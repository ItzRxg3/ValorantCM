# ValorantCM: hướng dẫn sử dụng

[Trang chính](../README.md) · Tiếng Việt

ValorantCM lưu cài đặt VALORANT của bạn dưới dạng các cấu hình. Bạn lưu cài đặt của một tài khoản một lần, sau đó có thể áp dụng lại cho chính tài khoản đó, chuyển sang các tài khoản khác của bạn, hoặc chia sẻ cho bạn bè bằng một mã hoặc một tệp.

## Mục lục

- [Tải xuống](#tải-xuống)
- [Trước khi bắt đầu](#trước-khi-bắt-đầu)
- [Lưu cài đặt của bạn](#lưu-cài-đặt-của-bạn)
- [Xem và chỉnh sửa cấu hình](#xem-và-chỉnh-sửa-cấu-hình)
- [Áp dụng cấu hình](#áp-dụng-cấu-hình)
- [Nhiều tài khoản](#nhiều-tài-khoản)
- [Chia sẻ và nhập](#chia-sẻ-và-nhập)
- [Bản sao lưu](#bản-sao-lưu)
- [Cài đặt ứng dụng](#cài-đặt-ứng-dụng)
- [Cấu hình gồm những gì](#cấu-hình-gồm-những-gì)
- [An toàn](#an-toàn)
- [Các sự cố thường gặp](#các-sự-cố-thường-gặp)
- [Tuyên bố miễn trừ](#tuyên-bố-miễn-trừ)

## Tải xuống

1. Mở [bản phát hành mới nhất](https://github.com/ItzRxg3/ValorantCM/releases/latest) và tải `ValorantCM.exe`.
2. Chạy tệp đó. Không có trình cài đặt: ứng dụng chỉ là một tệp, bạn có thể để ở bất kỳ thư mục nào.

Ứng dụng chạy trên Windows 10 và 11 (64-bit). Cần có WebView2 Runtime, Windows 11 và Windows 10 đã cập nhật đều có sẵn.

Để chắc chắn tệp là bản chính thức, hãy so sánh mã băm SHA-256 của nó với mã băm trong ghi chú phát hành và trong `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Ứng dụng cũng có thể tự kiểm tra như vậy: **Giới thiệu** → **Đối chiếu với bản phát hành trên GitHub**.

## Trước khi bắt đầu

- **Riot Client** phải đang chạy và đã đăng nhập. Thẻ ở đầu thanh bên cho biết tài khoản đang đăng nhập và Riot Client đã kết nối hay chưa.
- **VALORANT** phải được đóng trong lúc thay đổi cài đặt: trò chơi ghi lại cài đặt của chính nó khi thoát. Riot Client có thể để mở.
- Một tài khoản chỉ xuất hiện trong ứng dụng sau khi đã mở VALORANT trên máy tính này ít nhất một lần.

## Lưu cài đặt của bạn

![Lưu cài đặt thành cấu hình](screenshots/vi/save.webp)

1. Mở **Cấu hình** và bấm **Lưu cài đặt hiện tại**.
2. Đặt tên cho cấu hình, hoặc để trống ô này để tên được đặt theo tài khoản và ngày.
3. Ở mục **Nội dung cần lưu**, bỏ chọn những danh mục bạn không muốn đưa vào cấu hình.
4. Bấm **Lưu cấu hình**.

Bạn cũng có thể lưu cài đặt của bất kỳ tài khoản nào khác trên máy tính này: **Tài khoản** → **Lưu thành cấu hình**. Với tài khoản đang đăng nhập, bản chụp lấy từ đám mây của Riot; với các tài khoản khác, bản chụp lấy từ bản sao cài đặt của chúng trên máy tính này (tính đến lần chơi gần nhất tại đây).

## Xem và chỉnh sửa cấu hình

![Một cấu hình ở thẻ Tâm ngắm](screenshots/vi/config.webp)

Cấu hình mở ra với các thẻ giống như phần cài đặt của trò chơi: **Chung**, **Điều khiển**, **Tâm ngắm**, **Video** và **Âm thanh**, với giá trị dễ đọc thay vì các con số thô. Giá trị nào khác với mặc định của trò chơi sẽ có biểu tượng đặt lại bên cạnh: **Về mặc định của game**.

- Các nhãn bên dưới **Trong cấu hình này:** cho biết cấu hình gồm những danh mục nào. Bỏ chọn một danh mục để giữ nguyên các cài đặt đó khi áp dụng cấu hình.
- Đổi bất kỳ giá trị nào và cấu hình sẽ chuyển sang chế độ chỉnh sửa. Bấm **Lưu thay đổi**, **Lưu bản sao** hoặc **Hủy bỏ** ở phía dưới.
- **Tâm ngắm**: mọi hồ sơ tâm ngắm kèm bản xem trước trực tiếp. **Nhân bản** sao chép một hồ sơ, **Xóa hồ sơ** xóa nó, **Đặt làm tâm ngắm đang chọn** chọn hồ sơ mà trò chơi sẽ hiển thị. **Dùng tùy chọn nâng cao** mở các tâm ngắm khi ngắm qua ống ngắm và tâm ngắm súng bắn tỉa, giống như trong trò chơi.

![Thẻ Điều khiển](screenshots/vi/controls.webp)

- **Điều khiển**: độ nhạy và mọi phím gán, kể cả phím gán riêng cho từng đặc vụ. Bấm vào một phím rồi nhấn phím mới (nút chuột hoặc một nấc con lăn cũng được). Bấm chuột phải vào phím để bỏ gán, nhấn Esc để hủy.

## Áp dụng cấu hình

![Hộp thoại áp dụng](screenshots/vi/apply.webp)

1. Mở cấu hình và bấm **Áp dụng**.
2. Hộp thoại liệt kê các danh mục cùng số giá trị mà mỗi danh mục sẽ thay đổi. **đã giống nhau** nghĩa là không có gì để thay đổi.
3. Bấm vào con số cạnh một danh mục để xem từng giá trị dưới dạng “hiện tại → sau khi áp dụng”, và bỏ chọn những giá trị bạn muốn giữ nguyên.
4. Với tâm ngắm, bạn có thể **Thay tâm ngắm của tôi** hoặc thêm vào những tâm ngắm đang có (**Thêm vào của tôi**, rồi chọn các hồ sơ cần thêm).
5. Bấm **Áp dụng**.

Cài đặt hiện tại của bạn được sao lưu trước. Nếu không hài lòng với kết quả, hãy bấm **Hoàn tác** trong thông báo hiện ra, hoặc khôi phục bản sao lưu ở thẻ **Bản sao lưu**. Bạn sẽ thấy các thay đổi vào lần mở VALORANT tiếp theo.

Cần biết:

- **Hiển thị** (độ phân giải và chế độ cửa sổ) phụ thuộc vào màn hình, nên mặc định không được chọn khi cấu hình đến từ tài khoản khác.
- **Đồ họa** và **Hiển thị** được lưu trên máy tính này chứ không nằm trong đám mây của Riot. Nếu máy tính này chưa có tệp của tài khoản, hãy mở VALORANT bằng tài khoản đó một lần.
- **Từ đã chặn** mang tính cá nhân. Chúng nằm trong **Giao diện và lối chơi** và chỉ được chuyển khi bạn chọn chúng.

## Nhiều tài khoản

![Các tài khoản trên máy tính này](screenshots/vi/accounts.webp)

**Tài khoản** liệt kê mọi tài khoản đã chơi VALORANT trên máy tính này, kèm tâm ngắm và độ nhạy của chúng.

Riot chỉ cho phép thay đổi cài đặt đám mây của tài khoản đang đăng nhập trong Riot Client. Để đưa một cấu hình vào nhiều tài khoản cùng lúc, hãy mở cấu hình, bấm **Cho tài khoản…**, chọn các tài khoản và nội dung cần chuyển, rồi bấm **Đồng bộ**:

- tài khoản đang đăng nhập nhận mọi thứ ngay lập tức;
- các tài khoản khác nhận ngay phần đồ họa và hiển thị, còn phần còn lại chờ trong hàng đợi. Khi bạn đăng nhập vào tài khoản đó trong Riot Client, ứng dụng (phải đang chạy) sẽ tự áp dụng cấu hình.

Lần đồng bộ mới cho một tài khoản sẽ thay thế lần đang chờ của tài khoản đó. Bạn có thể hủy một lần đồng bộ đang chờ ở trang **Tài khoản**.

Biểu tượng thùng rác cạnh một tài khoản sẽ gỡ tài khoản đó khỏi máy tính này: ứng dụng sao lưu các tệp cài đặt của nó và xóa thư mục cài đặt VALORANT của nó. Các cài đặt do Riot lưu (tâm ngắm, phím gán, độ nhạy và phần lớn cài đặt của trò chơi) được giữ nguyên.

## Chia sẻ và nhập

**Chia sẻ** trên trang của một cấu hình sẽ tạo một bản sao cho người khác:

- chọn các danh mục cần đưa vào;
- **Sao chép mã** đặt mã `VCM1-…` vào bộ nhớ tạm, **Lưu tệp…** lưu thành tệp `.vcm`.

Dữ liệu cá nhân không bao giờ được đưa vào: thiết bị âm thanh, các thỏa thuận đã chấp nhận, ID màn hình và Riot ID của bạn. Từ đã chặn chỉ được đưa vào nếu bạn chọn.

Để thêm cấu hình của người khác, bấm **Nhập** ở trang **Cấu hình** rồi dán mã, hoặc chọn tệp `.vcm` (bạn cũng có thể kéo tệp vào cửa sổ). Cấu hình đã nhập sẽ vào thư viện của bạn và không có gì thay đổi cho đến khi bạn áp dụng nó. Ứng dụng chỉ giữ lại các cài đặt đã biết từ cấu hình đó, mỗi cài đặt nằm trong danh mục của nó.

## Bản sao lưu

Ứng dụng tạo bản sao lưu trước mỗi lần áp dụng, đồng bộ và khôi phục, và giữ 50 bản gần nhất cho mỗi tài khoản. Một bản sao lưu chứa cài đặt đám mây của tài khoản và các tệp đồ họa của nó.

**Khôi phục** đưa cài đặt của tài khoản về trạng thái trong bản sao lưu. Việc này cần tài khoản đó đang đăng nhập trong Riot Client và VALORANT đã đóng, và nó sao lưu trạng thái hiện tại trước, nên một lần khôi phục cũng có thể được hoàn tác. **Mở thư mục** hiển thị các tệp sao lưu.

## Cài đặt ứng dụng

![Cài đặt](screenshots/vi/settings.webp)

- **Ngôn ngữ**: 26 ngôn ngữ, hoặc ngôn ngữ của Windows.
- **Chủ đề**: tám chủ đề, hoặc **Theo hệ thống** để theo chế độ sáng hoặc tối của Windows.
- **Hoạt ảnh**: đầy đủ hoặc giảm bớt. Chế độ giảm bớt tự được dùng khi “Hiệu ứng hoạt ảnh” của Windows đang tắt.
- **Mở thư mục dữ liệu**: cấu hình và bản sao lưu được lưu trong `%APPDATA%\ValorantCM`.

**Giới thiệu** hiển thị phiên bản và SHA-256 của tệp đang chạy, đồng thời đối chiếu nó với bản phát hành trên GitHub.

## Cấu hình gồm những gì

| Danh mục | Bao gồm | Nơi lưu |
| --- | --- | --- |
| Tâm ngắm | mọi hồ sơ tâm ngắm và hồ sơ đang chọn | đám mây của Riot |
| Chuột | độ nhạy | đám mây của Riot |
| Gán phím | các phím, kể cả phím gán riêng cho từng đặc vụ | đám mây của Riot |
| Âm thanh | âm lượng, trò chuyện thoại, micro | đám mây của Riot |
| Giao diện và lối chơi | bản đồ nhỏ, thông số hiệu năng, các cài đặt khác | đám mây của Riot |
| Đồ họa | chất lượng, giới hạn FPS, Reflex | máy tính này |
| Hiển thị | độ phân giải và chế độ cửa sổ | máy tính này |

Không bao giờ được chuyển: thiết bị âm thanh, các thỏa thuận đã chấp nhận, lựa chọn màn hình và Riot ID của bạn. Một vài tùy chọn thuộc về tài khoản Riot của bạn chứ không thuộc cài đặt của trò chơi (ví dụ ẩn Riot ID), nên chúng cũng không nằm trong cấu hình.

## An toàn

- ValorantCM không bao giờ chạm vào tiến trình của trò chơi hay Riot Vanguard: không dùng handle tiến trình, không đọc bộ nhớ, không chèn mã, không dùng driver, không giả lập thao tác nhập. Để biết trò chơi có đang chạy hay không, nó chỉ đọc danh sách tên tiến trình.
- Cài đặt được đọc và ghi theo cách trò chơi làm: qua kết nối cục bộ của Riot Client và dịch vụ cài đặt của Riot, cùng các tệp cấu hình của trò chơi trong `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Không có gì được gửi đi đâu ngoài các dịch vụ của chính Riot.
- Dịch vụ cài đặt không phải là API công khai chính thức. Riot có thể thay đổi nó bất cứ lúc nào, và bạn dùng ứng dụng này với rủi ro của riêng mình.

## Các sự cố thường gặp

- **“Cần mở Riot Client và đăng nhập”**: hãy mở Riot Client và đăng nhập.
- **“Đóng VALORANT để áp dụng”**: hãy thoát trò chơi. Riot Client có thể để mở.
- **“không có tệp trên máy tính này”** cạnh Đồ họa hoặc Hiển thị: tài khoản này chưa chơi trên máy tính này. Hãy mở VALORANT bằng tài khoản đó một lần.
- **Tài khoản không có trong danh sách**: hãy mở VALORANT bằng tài khoản đó một lần, rồi bấm **Làm mới** ở trang **Tài khoản**.
- **Có gì đó không ổn sau khi áp dụng**: bấm **Hoàn tác**, hoặc khôi phục bản sao lưu từ thẻ **Bản sao lưu**.

## Tuyên bố miễn trừ

ValorantCM là công cụ miễn phí, không chính thức, được cung cấp “nguyên trạng”, không kèm bất kỳ bảo hành nào. Bạn sử dụng nó với rủi ro của riêng mình.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
