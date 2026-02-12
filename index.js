const { faker } = require('@faker-js/faker');
const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const methodOverride=require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));


let  getRandomUser=()=> {
  return [
     faker.string.uuid(),
     faker.internet.username(),
     faker.internet.email(),
 faker.internet.password(),    
];
}
const mysql=require('mysql2');


const connection =  mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'practice',
  password:''
});

app.get("/",(req,res)=>{
    let q="SELECT count(*) FROM manyuser";
    try{
        connection.query(q,(err,result)=>{
            
            
            if(err) throw err;
            let count=result[0]["count(*)"];
            res.render("home.ejs",{count});
        });

    }
    catch(err){
        console.log("some error in DB");

    }
});
app.get("/user",(req,res)=>{
    let q="SELECT * From manyuser";
    try{
        connection.query(q,(err,result)=>{
            res.render("show.ejs",{result});
        });
    }
    catch(err){
        console.log("some err in db");
    }
});

app.get("/user/:id/edit",(req,res)=>{
    let {id}=req.params;
    let q=`SELECT * FROM manyuser WHERE id='${id}'`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            console.log(result);
            
            
            res.render("edit.ejs",{result});
        });

    }
    catch(err){
        console.log("some error in db");

    }
});


app.patch("/user/:id",(req,res)=>{
    let {id}=req.params;
    let {password:formpass,username:newusername}=req.body;
    let q=`SELECT * FROM manyuser WHERE id='${id}'`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            
            
            if(formpass!=result[0].password){
                res.send("wrong password");
            }
            else{
                let q2=`UPDATE manyuser SET username='${newusername}' WHERE id='${id}'`;
                connection.query(q2,(err,result)=>{
                    res.redirect("/user");
                });

            }
            

        });
    }
    catch(err){
        console.log("some error in db");
    }
    
    
})

/*let q="INSERT INTO manyuser (id,username,email,password) VALUES ?";
let data=[];
for(let i=1;i<=100;i++){
    data.push(getRandomUser());
}*/

/*try{
    connection.query(q,[data],(err,result)=>{
        if(err) throw err;
        console.log(result);
        console.log(result.length);
    })

}
catch(err){
    console.log(err);

}
connection.end();*/
app.listen(port,()=>{
    console.log(`app is listening on port${port}`);
});


