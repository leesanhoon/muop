# Mướp — game nuôi mèo ảo trên web (bản 1)

## Ý tưởng một câu
Nhặt một chú mèo mướp trong thùng giấy về nuôi ở góc ban công kiểu Việt. Mèo sống theo giờ thật: đói, buồn, bẩn, buồn ngủ theo đồng hồ. Cách bạn chăm sẽ quyết định nó lớn lên thành dạng nào.

## Vòng chơi mỗi ngày (vài phút)
- Vào game: nhận quà điểm danh, xem chỉ số.
- Cho ăn, tắm, dọn cát, vuốt ve, cho ngủ.
- Chơi mini-game để kiếm xu, rồi mua đồ ăn và đồ trang trí.

## Chỉ số (0–100, giảm theo giờ thật)
- No bụng: hết sau khoảng 8 giờ.
- Vui: hết sau khoảng 10 giờ.
- Sạch: giảm chậm, giảm nhanh hơn khi có phân chưa dọn.
- Năng lượng: giảm khi thức, hồi khi ngủ. Từ 22h đến 6h mèo tự đi ngủ khi mệt.
- Bỏ đói hoặc để bẩn kéo dài 2 giờ thì mèo ốm, mua thuốc để chữa. Mèo không chết (game thân thiện).

## Lớn lên và tiến hoá
- Thùng giấy → mèo con (0–1 ngày) → mèo nhỡ (1–3 ngày) → trưởng thành (từ ngày 3).
- Lúc trưởng thành, hướng phát triển chọn theo cách chăm:
  - Mèo Lực Sĩ: chơi nhiều.
  - Mèo Mũm Mĩm: ăn nhiều đồ ngọt.
  - Mèo Bụi Đời: bị bỏ bê lâu.
  - Mèo Ngoan (nhánh ẩn): chăm đều tay.

## Mini-game
- Bắt chuột: chuột thò lên từ 9 lỗ, chạm để bắt, tránh cây chổi. 25 giây.
- Hứng cá: kéo chén hứng cá rơi, tránh dép. 30 giây.
- Mỗi lượt tốn năng lượng, tăng vui, thưởng xu.

## Chất Việt
Gạch bông, ban công, đồ ăn Việt (bánh mì pate, cơm cá kho, bánh flan, sữa), đồ trang trí lồng đèn, chậu trầu bà, cành mai. Có sự kiện theo mùa (Giáng sinh, Tết, Trung thu).

## Kỹ thuật
- Web tĩnh (HTML/CSS/JS, không build), dữ liệu lưu trong trình duyệt (localStorage), chưa có tài khoản.
- Hình vẽ bằng SVG sinh từ code, không dùng ảnh ngoài, không emoji.
- Font Be Vietnam Pro tự host.
- Hook kiểm thử: `window.game`, `?speed=N` để tua nhanh thời gian, `?reset=1`.

## Chưa làm (để sau)
- Nuôi chung với bạn bè, ghé nhà nhau, bảng xếp hạng (cần máy chủ).
- Nhiều loài thú khác, quảng cáo hoặc bán đồ trong game.

## Tránh
Không dùng tên, nhân vật, hình của Tamagotchi hay game thương mại khác. Chỉ mượn cảm giác chung.
