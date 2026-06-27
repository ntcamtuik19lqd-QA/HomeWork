# 📌 Key Takeaways - API Testing (Lesson 11)

## API Basics

- API (Application Programming Interface) là cầu nối giúp các hệ thống giao tiếp với nhau.
- Client gửi **Request**, Server trả về **Response**.
- API giúp Frontend, Backend và các hệ thống bên thứ ba làm việc cùng nhau.

---

## Vì sao cần API Testing?

- ✅ Đảm bảo API hoạt động đúng.
- ✅ Phát hiện bug sớm trước khi ảnh hưởng UI.
- ✅ Kiểm tra bảo mật.
- ✅ Kiểm tra hiệu năng.
- ✅ Test độc lập với Frontend.
- ✅ Hỗ trợ Regression Testing.

---

## Thành phần của API

### Endpoint

Địa chỉ API.

```
https://example.com/api/users
```

### HTTP Methods

| Method | Chức năng |
|---------|-----------|
| GET | Lấy dữ liệu |
| POST | Tạo mới |
| PUT | Cập nhật toàn bộ |
| PATCH | Cập nhật một phần |
| DELETE | Xóa |

### Request

Bao gồm:

- Headers
- Query Parameters
- Request Body

### Response

Bao gồm:

- Status Code
- Headers
- Response Body

---

## Status Code quan trọng

| Code | Ý nghĩa |
|------|----------|
|200|Success|
|201|Created|
|400|Bad Request|
|401|Unauthorized|
|403|Forbidden|
|404|Not Found|
|500|Internal Server Error|

---

## JSON

JSON là định dạng dữ liệu phổ biến nhất khi làm API.

Các kiểu dữ liệu:

- String
- Number
- Boolean
- Null
- Object
- Array

Ví dụ

```json
{
  "name": "John",
  "age": 20,
  "active": true
}
```

---

## Cách gọi API

- cURL
- Postman
- Playwright
- RestAssured
- JMeter

---



## Checklist khi Test API

### Request

- [ ] URL đúng
- [ ] Method đúng
- [ ] Headers đúng
- [ ] Params đúng
- [ ] Body đúng

### Response

- [ ] Status Code đúng
- [ ] Response Time đạt yêu cầu
- [ ] Header đúng
- [ ] Body đúng dữ liệu

### Business Logic

- [ ] Đúng dữ liệu
- [ ] Đúng nghiệp vụ
- [ ] Không thiếu field
- [ ] Không dư field

### Security

- [ ] Authentication
- [ ] Authorization
- [ ] Invalid Token
- [ ] Expired Token

---

## Những điều cần nhớ
- API = Contract giữa Client và Server.
-  Request = Method + URL + Header + Params + Body.
- Response = Status Code + Header + Body.
- JSON là định dạng dữ liệu phổ biến nhất khi làm API.
- Authentication thường theo flow:
- Login → Token → Authorization Header → Protected APIs.
- Khi test API, luôn verify:
    - Status Code
    - Response Body
    - Response Time
    - Business Logic