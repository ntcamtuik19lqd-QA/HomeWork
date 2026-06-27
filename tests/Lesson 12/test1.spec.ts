import { test, expect } from "@playwright/test";

test.describe("Test1:Login success", async () => {
  test("login success with admin account", async ({ request }) => {
    const response = await request.post(
      "https://material.playwrightvn.com/api/user-management/v1/login.php",
      {
        data: {
          email: "admin@example.com",
          password: "password",
        },
      },
    );
    const statusCode = response.status();
    expect(statusCode).toBe(200);
    const responseBody = await response.json();
    const accessToken = responseBody.data.token;
    console.log(accessToken);
    expect(accessToken).toBeTruthy();
  });
  test("Login success with normal user ", async ({ request }) => {
    const loginRequest = await request.post(
      "https://material.playwrightvn.com/api/user-management/v1/login.php",
      {
        data: {
          email: "Camtu12@gmail.com",
          password: "password",
        },
      },
    );
    const statusCode = loginRequest.status();
    expect(statusCode).toBe(200);
    const responseBody = await loginRequest.json();
    const accessToken = responseBody.data.token;
    console.log(accessToken);
    expect(accessToken).toBeTruthy();
  });
});
