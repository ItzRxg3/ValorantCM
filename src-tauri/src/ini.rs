//! Minimal line-preserving INI editor for Unreal config files.
//! Untouched lines, comments, ordering and line endings are kept byte-for-byte.

#[derive(Debug, Clone)]
pub struct Ini {
    lines: Vec<String>,
    newline: &'static str,
    trailing_newline: bool,
}

fn header(line: &str) -> Option<&str> {
    let t = line.trim();
    (t.starts_with('[') && t.ends_with(']') && t.len() >= 2).then(|| &t[1..t.len() - 1])
}

fn key_value(line: &str) -> Option<(&str, &str)> {
    let t = line.trim_start();
    if t.is_empty() || t.starts_with(';') || t.starts_with('#') || t.starts_with('[') {
        return None;
    }
    let i = t.find('=')?;
    Some((t[..i].trim_end(), &t[i + 1..]))
}

impl Ini {
    pub fn parse(text: &str) -> Self {
        Ini {
            lines: text.lines().map(str::to_owned).collect(),
            newline: if text.contains("\r\n") { "\r\n" } else { "\n" },
            trailing_newline: text.ends_with('\n'),
        }
    }

    pub fn render(&self) -> String {
        let mut s = self.lines.join(self.newline);
        if self.trailing_newline {
            s.push_str(self.newline);
        }
        s
    }

    /// (header index, end index exclusive) of a section.
    fn section(&self, name: &str) -> Option<(usize, usize)> {
        let start = self.lines.iter().position(|l| header(l) == Some(name))?;
        let end = self.lines[start + 1..]
            .iter()
            .position(|l| header(l).is_some())
            .map_or(self.lines.len(), |p| start + 1 + p);
        Some((start, end))
    }

    pub fn entries(&self, section: &str) -> Vec<(String, String)> {
        let Some((s, e)) = self.section(section) else { return vec![] };
        self.lines[s + 1..e]
            .iter()
            .filter_map(|l| key_value(l).map(|(k, v)| (k.to_owned(), v.to_owned())))
            .collect()
    }

    pub fn get(&self, section: &str, key: &str) -> Option<String> {
        self.entries(section).into_iter().find(|(k, _)| k == key).map(|(_, v)| v)
    }

    /// Sets a value, replacing the first occurrence and dropping duplicates.
    pub fn set(&mut self, section: &str, key: &str, value: &str) {
        let line = format!("{key}={value}");
        let Some((s, e)) = self.section(section) else {
            if self.lines.last().is_some_and(|l| !l.trim().is_empty()) {
                self.lines.push(String::new());
            }
            self.lines.push(format!("[{section}]"));
            self.lines.push(line);
            return;
        };
        let hits: Vec<usize> = (s + 1..e).filter(|&i| key_value(&self.lines[i]).is_some_and(|(k, _)| k == key)).collect();
        if let Some(&first) = hits.first() {
            self.lines[first] = line;
            for &i in hits[1..].iter().rev() {
                self.lines.remove(i);
            }
        } else {
            // Insert after the last non-blank line of the section.
            let mut at = e;
            while at > s + 1 && self.lines[at - 1].trim().is_empty() {
                at -= 1;
            }
            self.lines.insert(at, line);
        }
    }

    /// Removes every line of `section` whose key matches the predicate. Returns how many.
    pub fn remove_where(&mut self, section: &str, mut pred: impl FnMut(&str) -> bool) -> usize {
        let Some((s, e)) = self.section(section) else { return 0 };
        let doomed: Vec<usize> = (s + 1..e).filter(|&i| key_value(&self.lines[i]).is_some_and(|(k, _)| pred(k))).collect();
        for &i in doomed.iter().rev() {
            self.lines.remove(i);
        }
        doomed.len()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const SAMPLE: &str = "[Settings]\r\nLocalSettingsVersion=7\r\nA::X=1\r\n\r\n[Other]\r\nY=2\r\n";

    #[test]
    fn untouched_roundtrip_is_identical() {
        assert_eq!(Ini::parse(SAMPLE).render(), SAMPLE);
    }

    #[test]
    fn set_replace_insert_and_remove() {
        let mut ini = Ini::parse(SAMPLE);
        ini.set("Settings", "A::X", "5");
        ini.set("Settings", "A::Z", "9");
        ini.set("New", "K", "v");
        assert_eq!(ini.get("Settings", "A::X").as_deref(), Some("5"));
        assert_eq!(
            ini.render(),
            "[Settings]\r\nLocalSettingsVersion=7\r\nA::X=5\r\nA::Z=9\r\n\r\n[Other]\r\nY=2\r\n\r\n[New]\r\nK=v\r\n"
        );
        assert_eq!(ini.remove_where("Settings", |k| k.starts_with("A::")), 2);
        assert_eq!(ini.entries("Settings").len(), 1);
    }

    #[test]
    fn values_with_equals_and_quotes_survive() {
        let ini = Ini::parse("[S]\nK=\"{\\\"a\\\":1}\"=x\n");
        assert_eq!(ini.get("S", "K").as_deref(), Some("\"{\\\"a\\\":1}\"=x"));
    }
}
