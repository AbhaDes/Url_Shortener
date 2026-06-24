const express = require ('express');
const PORT = 3000

const app = express(); //we create an application which allows us to set up out entire server 

app.get('/', (req, res)=>{
    console.log('Hello World');
    res.status(500).json({"message": "hi how are you"})
})
//import the router 
const urlRouter = require('./routes/urlRouter');
//middleware to parse json()
app.use(express.json());
///mount the router
app.use('/url', urlRouter);


// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
