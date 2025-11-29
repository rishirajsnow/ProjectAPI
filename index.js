const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");//current directory

const app = express();

const PORT = 8000;

//Middleware - pluggin
app.use(express.urlencoded({ encoded: false }))

app.use((req,res,next)=>{
    fs.appendFile('log.txt',`\n${Date.now()}: ${req.method}: ${req.path}`,(err,data)=>{
        next();
    })
    console.log("hello middleware 1");
    req.myUsrName="Rishi";
    //return res.json({msg:"hello from middleware 1"})
    next();
})

app.use((req,res,next)=>{
    console.log("hello from middleware 2",req.myUsrName);
    //return res.end("hey")
    next();
})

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
    let userId = Number(req.params.id);
    filtered = users.filter((a) => a.id !== userId)
    fs.writeFile("MOCK_DATA.json", JSON.stringify(filtered), (err, data) => {
        return res.json({ status: "pending" })
    })

})
//dynamic route or path


app.post("/api/users", (req, res) => {
    //TO DO: Post API
    const body = req.body;
    users.push({ ...body, id: users.length + 1 })
    fs.writeFile("MOck_DATA.json", JSON.stringify(users), (err, data) => {
        return res.json({ status: "Pending" })
    })

})



app.listen(PORT, () => `Server started at port ${PORT}`)