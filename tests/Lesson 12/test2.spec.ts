import { test, expect } from "@playwright/test";

test.describe("Test2: Create user", () => {
  test("create user", async ({ request }) => {
    // Login
    const response = await request.post(
      "https://material.playwrightvn.com/api/user-management/v1/login.php",
      {
        data: {
          email: "admin@example.com",
          password: "password",
        },
      },
    );

    expect(response.status()).toBe(200);

    const loginBody = await response.json();
    const token = loginBody.data.token;

    // Create user
    const responseCreate = await request.post(
      "https://material.playwrightvn.com/api/user-management/v1/users.php",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: {
          name: "Cam tu",
          email: "Camtu123@gmail.com",
          password: "password",
          facebook: "https://facebook.com/newuser",
          avatar: "https://i.pravatar.cc/150?img=20",
          hobbies: "Reading, Coding",
          role: "user",
        },
      },
    );

    expect(responseCreate.status()).toBe(201);
    const responseBody = await responseCreate.json();
    expect(responseBody.success).toBe(true);
    expect(responseBody.user.name).toBe("Cam tu");
    expect(responseBody.user.email).toBe("Camtu123@gmail.com");
    expect(responseBody.user.role).toBe("user");

    // get user and check new user is correct
    const apiGetUser = await request.get(
      "https://material.playwrightvn.com/api/user-management/v1/users.php",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    const responseUser = await apiGetUser.json();
    const newUser = responseUser.users.find(
      (user: any) => user.email === "Camtu123@gmail.com",
    );
    expect(newUser).toBeDefined();
    expect(newUser.name).toBe("Cam tu");
    expect(newUser.email).toBe("Camtu123@gmail.com");
    expect(newUser.role).toBe("user");
    const userID = newUser.id ;
    console.log(userID);

    /// remove user
    const apiRemoveUser = await request.delete("https://material.playwrightvn.com/api/user-management/v1/users.php",{
        headers:{
           Authorization: `Bearer ${token}`,
        },
        data:{
            id: `${userID}`
        }
    })
    const responseStausCode = apiRemoveUser.status();
    expect(responseStausCode).toBe(200);
    const responseApi = apiRemoveUser.json();
    
  });
});
