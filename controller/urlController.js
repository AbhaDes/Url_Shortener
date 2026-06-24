//import the url pool from database.js
const pool = require ('/Users/abhadeshpande/Documents/CodingProjects/Personal/url_shortener/database.js');
const {encodeBase62} = require("../utils/shortenerAlgo");


//1. Endpoint for creating short URL -- take in a long url, store in database, get id, make short url, return short url
const createShortUrl = async (req, res) => {
    const long_url = req.body.url; //this captures the body sent in the url
    //check if the url submitted is valid
    const isValid = URL.canParse(long_url);
    
    if(!isValid){
        return res.status(400).send({message: "Invalid URL. Please send a valid one"});
    }
    
   try{
        const result = await pool.query('INSERT INTO urls(url) VALUES($1) RETURNING *',[long_url]);
        //store the new url to return the responsse 
        const newUrl = result.rows[0];
        
        const short_url = encodeBase62(newUrl.id); //call the encoding function
        
        //update the database
        const insert = await pool.query("UPDATE urls SET shortened_url = $1 WHERE id = $2 RETURNING*", [short_url, newUrl.id]);
        
        if(result.rows != null){
            console.log("returning the url object on the frontend");
            res.status(201).send({
                "newUrl":{
                    "id" : newUrl.id, 
                    "long_url": newUrl.url,
                    "short_url": insert.rows[0].shortened_url,
                    "created_at": newUrl.created_at,
                    "updated_at": newUrl.updated_at,    
                },
                message: 'New Url created successfully'
                
            });
        }
    }catch(error){
        console.log(error);
        return res.status(500).send({message: "Internal Server Error. Please try again later"});
        
    }
}


//endpoint for retrieving the original url using the short url
const getUrl = async(req, res) => {
    console.log("Hitting endpoint get Long Url");
    const short_url = req.body.short_url;
    console.log("Using short_url through the body", short_url);
    //this is supposed to find the complimentary long url from the database, depending on the shorter one that's sent
    const result = await pool.query('SELECT url FROM urls WHERE shortened_url = $1', [short_url]);
    const urlObj = result.rows[0];
    console.log(result);
    if(result.rows.length == 0 ){
        return res.status(404).send({message: "This url does not exist."});
    }
    //we want to get the original url and then return it 
    console.log("Returning long url on the frontend");
    if(result.rows[0] != null){
        res.status(200).send({
            "url":{
                "id":urlObj.id,
                "long_url": urlObj.url,
                "short_url":urlObj.shortened_url,
                "created_at":urlObj.created_at,
                "updated_at": urlObj.updated_at
            }

        })
    }

}

//endpoint to update url 
const updateUrl = async (req, res) => {
    const {id, short_url} = req.body;
    
    //validate both id and short_url 
    if(!id || !short_url){
        res.status(400).send({message: "Missing required feilds"});
    }

    const result = await pool.query("UPDATE urls SET shortened_url = $1 WHERE id = $2", [short_url, id]);
    if(result.rowCount == 0){
        res.status(404).send({message: "Record not found"});
    }else{
        return res.status(200).send({
            "url": {
                "updated_url" : result.row[0].shortened_url
            }
        })
    }


}
//endpoint to delete url 
const deleteUrl = async (req, res) => {
    //takes in short url
    const short_url = req.body.short_url;
    //look for it in the database 
    const result = await pool.query('SELECT FROM urls WHERE shortened_url = $1', [short_url]);
    if(result.rows.length == 0){
        res.status(404).send({message: "This url does not exist"});
    }
    const isDeleted = await pool.query('DELETE FROM urls WHERE shortened_url = $1', [short_url]);
    if(isDeleted.rowCount > 0){
        res.status(204).send({message: "Row was deleted successfully"});
    }
    

}

module.exports = {createShortUrl, getUrl, deleteUrl, updateUrl};