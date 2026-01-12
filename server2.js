import { createServer } from "http";
import fs from 'fs/promises';

const PORT = process.env.PORT || 5000;

const users = [
  { id: 1, name: "vimal" },
  { id: 2, name: "sowmiya" },
  { id: 3, name: "vs" },
];

//middleware
const logger = (req, res, next) => {
  const registerLog = async() => {
    try {
      await fs.appendFile('./log.txt', `\n${req.method} - ${req.url}`)
    } catch (error) {
      console.log(error)
    }
  }
  registerLog();
  next();
};

const jsonContentType = (req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
};

//handlers
const getUsersHandler = (res) => {
  res.statusCode = 200;
  res.write(JSON.stringify(users));
  res.end();
};

const getUserByIdHandler = (req, res) => {
  const id = req.url.split("/")[3];
  console.log(id);
  const user = users.find((user) => user.id == parseInt(id));
  if (user) {
    res.statusCode = 200;
    res.write(JSON.stringify(user));
  } else {
    res.statusCode = 404;
    res.write(JSON.stringify({ message: "USER_NOT_FOUND" }));
  }
  res.end();
};

const notFoundHandler = (res) => {
  res.statusCode = 404;
  res.write(JSON.stringify({ message: "USER_NOT_FOUND" }));
  res.end();
};

const createUserHandler = (req, res) => {
    let body = "";
    req.on("data", (chunk) => {
        body += chunk.toString();
    })
    req.on("end", () => {
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.write(JSON.stringify(newUser));
        res.end();
    })

}

const server = createServer(async (req, res) => {
  logger(req, res, () => {
    try {
      jsonContentType(req, res, () => {
        if (req.method === "GET") {
          if (req.url === "/api/users") {
            getUsersHandler(res);
          } else if (req.url.match(/\/api\/user\/([0-9]+)/)) {
            getUserByIdHandler(req, res);
          } else {
            notFoundHandler(res);
          }
        } else if (req.method === "POST") {
            if (req.url === "/api/users") {
                createUserHandler(req, res);
            }
        } else {
          res.statusCode = 405;
          res.write(JSON.stringify({ message: "METHOD_NOT_ALLOWED" }));
        }
      });
    } catch (error) {
      res.statusCode = 500;
      res.write(JSON.stringify({ message: "SERVER_ERR" }));
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
