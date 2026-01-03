const express = require('express');
const axios = require("axios")
const app = express();
const PORT = 3002;
app.get('/orders', async (req, res) => {
    const user = await axios.get("http://user-service:3001/users")
    console.log(user)    
res.json({orderId:110,user:user.data})
});
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
