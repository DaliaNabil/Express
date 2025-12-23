


const express = require("express"); 

const app = express();
const port = 3000;

app.use(express.json());

const users = [
    { id :"1", name: "user1", age: 27, email: "use1r@gmail.com" },
    {id:"2", name: "user2", age: 30, email: "user2@gmail.com" }
];

//signup

app.post("/user", (req, res) => {
    const { email, name, age } = req.body;

   

    const userExists = users.find((value) => value.email === email);

    if (userExists) {
        return res.status(409).json({ msg: "Email already exists" });
    }

    users.push({ name, age, email });

    return res.status(201).json({ msg: "User added successfully" });
});

//Update

app.patch("/update/:id", ( req, res , next )=>{
     const {id}= req.params;
     const user = users.find((value)=>{
        return value.id == id
     })

     if (user == undefined) {
        return res.status(404).json({ msg: "NOT Found" });
    }
    user.age == req.body.age
     return res.json({msg:" User age updated " ,})
})


// Delete User
app.delete("/user/:id", (req, res , next) => {
    const { id } = req.params;

    const userIndex = users.findIndex((value) => value.id == id);

    if (userIndex === -1) {
        return res.status(404).json({ msg: "User Not Found" });
    }

    users.splice(userIndex, 1);

    return res.json({ msg: "User deleted successfully" });
});


// Search  by Name
app.get("/user/getByName", (req, res) => {
  
    const { name } = req.query;

    if (!name) {
        return res.status(400).json({ msg: "name require" });
    }

    const searchUsers = users.filter((user) => 
        user.name.toLowerCase().includes(name.toLowerCase())
    );

    if (searchUsers.length === 0) {
        return res.status(404).json({ msg: "No users found with this name" });
    }

    return res.json({ msg: "Users found", searchUsers });
});

// Get All Users
app.get("/user", (req, res) => {
    return res.json({ 
        msg: "Success", 
        count: users.length, 
        users: users 
    });
});


// URL: GET /user/filter
app.get("/user/filter", (req, res , next) => {
    const { name, age } = req.query; 

    let filteredResults = [...users];


    if (name) {
        filteredResults = filteredResults.filter(user => 
            user.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    if (age) {
        filteredResults = filteredResults.filter(user => 
            user.age == age
        );
    }

    if (filteredResults.length === 0) {
        return res.status(404).json({ msg: "No users match these criteria" });
    }

    return res.json({ 
        msg: "Filtering successful", 
        count: filteredResults.length, 
        data: filteredResults 
    });
});


// URL: GET /user/:id
app.get("/user/:id", (req, res , next) => {
    const { id } = req.params;

    const user = users.find((value) => value.id == id);

    if (!user) {
        return res.status(404).json({ msg: "User Not Found" });
    }

    return res.json({ msg: "Success", user });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


