let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Alice Johnson', email: 'alice@example.com' }
];
module.exports = users

const {name, email} = req.body;
    // if (!name || !email) {
    //     return res.status(400).json({ error: 'Name and email are required' });
    // }
    //     // allows you to push the new user to the users array
    // // and return a success message saying the user was created successfully  
     
    //  const newUser = {
    //         id: users.length + 1,
    //         name,
    //         email
    //     };
    //     users.push(newUser);
    //     (res.status(201) .send(users) .json({ message: 'User created successfully' }))  }

    //   const updateUser = async (req, res) => {
    // const { id } = req.params;
    // const { name, email } = req.body;
    // const user = users.find(u => u.id === parseInt(id));
    // if (!user) {
    //     return res.status(404).json({ error: 'User not found' });
    // }
    // if (!name || !email) {
    //     return res.status(400).json({ error: 'Name and email are required' });
    // }
    // user.name = name;
    // user.email = email;
    // res.status(500) .json({ message: 'User updated successfully', user });