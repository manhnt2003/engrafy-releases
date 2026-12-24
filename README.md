# Engrafy

Ứng dụng ghi chú kèm ôn tập cho sinh viên. Dán câu trả lời từ ChatGPT, Gemini, Claude mà công thức, bảng, code vẫn giữ nguyên; bôi đen một ý để tạo thẻ ôn, app tự tính ngày ôn lại.

![Ghi chú có công thức, bảng và code sau khi dán](anh/dan.png)

## Dùng thử

| Cách | Dành cho | Link |
|---|---|---|
| **Bản web** (nhanh nhất, không cần cài) | Mọi máy, nên dùng Chrome hoặc Edge | [Mở Engrafy](https://manhnt2003.github.io/engrafy-releases/) |
| **Bản Windows** | Windows 10/11 64-bit | [Tải Engrafy 0.5.1 (166 MB)](https://github.com/manhnt2003/engrafy-releases/releases/download/v0.5.1/Engrafy-Setup-0.5.1.exe) |
| **Bản macOS** (cũ hơn, chưa thử trên máy Mac thật) | macOS 12 trở lên | [Chip M1 trở lên](https://github.com/manhnt2003/engrafy-releases/releases/download/v0.4.0/Engrafy-0.4.0-arm64.dmg) · [Chip Intel](https://github.com/manhnt2003/engrafy-releases/releases/download/v0.4.0/Engrafy-0.4.0-x64.dmg) |

Dùng thử miễn phí 60 ngày, đủ tính năng. Lần đầu cần có mạng để đăng nhập Google và kích hoạt.

### Mở bản web

1. Mở link bằng Chrome hoặc Edge. Nếu bấm link trong Zalo hay Messenger, hãy chọn "Mở bằng trình duyệt", vì Google không cho đăng nhập trong cửa sổ của các app đó.
2. Bấm **Đăng nhập để bắt đầu dùng thử 60 ngày** và chọn tài khoản Google.

Trang đăng nhập của Google hiện địa chỉ `yqkbcvdsfucouamvsjuj.supabase.co`. Đây là máy chủ đăng nhập của Engrafy.

### Cài trên Windows

1. Tải tệp `Engrafy-Setup-0.5.1.exe` ở bảng trên. Nếu trình duyệt cảnh báo, chọn **Giữ lại** (Keep).
2. Mở tệp vừa tải. Nếu hiện bảng xanh "Windows protected your PC", bấm **More info** (Thông tin thêm), rồi **Run anyway** (Vẫn chạy). Windows cảnh báo vì ứng dụng chưa có chữ ký số.
3. Đồng ý điều khoản, bấm tiếp tới khi xong.
4. Mở Engrafy và đăng nhập Google.

### Cài trên macOS

1. Tải đúng tệp cho chip của máy, mở tệp và kéo Engrafy vào Applications.
2. Mở Engrafy. Khi macOS chặn, vào **System Settings › Privacy & Security**, kéo xuống và bấm **Open Anyway**.

## Làm quen trong 3 phút

1. **Tạo ghi chú:** bấm **+ Ghi chú mới**, gõ tiêu đề rồi nhấn Enter.
2. **Dán:** chép một câu trả lời có công thức từ ChatGPT hoặc Gemini, nhấn Ctrl+V.
3. **Tạo thẻ:** bôi đen một câu, chọn **Tạo thẻ con ▸ › Hỏi – đáp**, gõ câu hỏi rồi nhấn Enter. Muốn che một từ để tự nhớ thì chọn **Đục lỗ**.

   ![Thanh Tạo thẻ con và Đục lỗ hiện khi bôi đen](anh/tao-the.png)
4. **Ôn:** bấm **Bắt đầu ôn** ở khung vàng, tự nhớ câu trả lời, bấm **Hiện**, rồi chọn mức độ nhớ. Dưới mỗi mức là số ngày tới lần ôn sau.

   ![Màn ôn tập với 6 mức chấm](anh/on-tap.png)
5. **Tìm:** nhấn Ctrl+K rồi gõ, không cần gõ dấu.

Trên máy Mac, dùng Cmd thay cho Ctrl.

## Câu hỏi thường gặp

**Ghi chú của tôi lưu ở đâu?** Trên máy của bạn, hoặc trong trình duyệt nếu dùng bản web. Ghi chú chỉ được gửi lên máy chủ khi bạn tự bật đồng bộ.

**Dùng bản web cần lưu ý gì?** Xóa dữ liệu trình duyệt có thể làm mất ghi chú. Hãy sao lưu trong **Cài đặt › Dữ liệu**.

**Hết 60 ngày thì sao?** Bạn vẫn xem, tìm, ôn và xuất được ghi chú, nhưng không tạo hay sửa được.

**Nhập bằng giọng nói dùng được chưa?** Đang thử nghiệm, còn chậm và nhận sai khá nhiều.

## Góp ý

Gặp lỗi hoặc muốn thêm tính năng, hãy viết ở [mục Issues](https://github.com/manhnt2003/engrafy-releases/issues).
