const express = require("express");
const users = require("./MOCK_DATA.json");//current directory

const app = express();

const PORT = 8000;

//Middleware - pluggin
app.use(express.urlencoded({encoded:false}))

//Routes
//http://localhost:8000/users

app.get("/users", (req, res) => {
    const html = `
    <h1>Name: </h1>
    <ul>
    ${users.map((user) => `<li>${user.first_name}   ${user.last_name}</li>`).join("")}
    </ul>`

    res.send(html);
})
app.get("/api/users", (req, res) => {
    return res.json(users);
})

app.route("/api/users/:id").get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id)

    return res.json(user)
}).patch((req, res) => {
    //Edit user with id
    return res.json({ status: "Pending" })
}).delete((req, res) => {
    //Delete user with id
    return res.json({ status: "pending" })
})
//dynamic route or path


app.post("/api/users", (req, res) => {
    //TO DO: Post API
    const body=req.body;
    console.log(body);
    return res.json({ status: "Pending" })
})



app.listen(PORT, () => `Server started at port ${PORT}`)