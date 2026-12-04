const express = require("express");
const app = express();
app.set("trust proxy", 1);
const cors  =require("cors")
// 3. CORS mein apna deployed frontend URL bhi daal
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "https://lumetrix-iota.vercel.app"],
  credentials: true
}))
require("dotenv").config();
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf.toString();
  },
}));
const connectDB = require("./config/database");

const cookieParser = require("cookie-parser");
app.use(cookieParser());




const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");
const paymentRouter = require("./routes/payment")

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);
app.use('/', paymentRouter)

// 1. Catch mein asli error print kar
connectDB()
  .then(() => {
    console.log("connecte to DB");
    // 2. Render apna PORT khud deta hai
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log("server running on", PORT);
    });
  })
  .catch((err) => {
    console.log("not connected:", err.message);
  });



















































// app.use("/" , (req ,res)=>{
//     res.send("thsiis me vikrant singh")
// })
//agar / route top pe ho to kuch nhi chalega kyuki jo v req aayega wo isse takrakar res bhejde ga duniya ko

// app.get("/user" , (req ,res)=>{
//     res.send("this is th get port")
// })

// app.post("/user" , (req , res)=>{
//     res.send("this is the postroute ")
// })

// //in this there is route and the route ahndler and when the response somr this this is called req handler and when they didi mnot res some this this is cvalled the middlware middleware is nothig  t is the route handler between the req and the request handler

// // us+er ---->it means humlod kitne baar v s de sakte hai
// // us?er------>it mean ki s important nhi hai hata v sakyte hai
// // us*er------>it means the bich me kuch v daal asakte hai
// app.put("/user" , (req ,res)=>{
//     res.send("thsi is th put route")
// })

// app.patch("/user" , (req , res)=>{
//     res.send("thsi is the patch route")
// })

// app.delete("/user" , (req , res)=>{
//     res.send("thsi si the delete route")
// })

// app.listen(3000 , ()=>{
//     console.log("server is running on the port 3000")
// })

// const express = require("express");

// const app = express();

// const { connectDB } = require("./config/database");
// const User = require("./models/user")
// const newuserModel = require("./models/newuser")
// app.use(express.json())

// app.post("/signup" ,async (req ,res)=>{

//     console.log(req.body)
// //our server not able to the read json data

//     const user = new User(req.body)

//     try{
//         user.save()
//         res.send("data added successfully")
//     }
//     catch(err){
//         res.status(400).send("there is errpr"+err)
//     }

//         // const user = new User({
//         //     firstName:"virat",
//         //     lastName :"singh",
//         //     emailId:"vikrantsinghan5@gtmail.com",
//         //     password:"vikrant123e"
//         // })

//         // try{
//         //      await user.save()

//         // res.send("user added successfullyt")

//         // }catch(err){
//         //     res.status(400).send("there is some error"+err)
//         // }

//         // const user = new newuserModel({
//         //     firstName:"Vikrnt",
//         //     lastName:"Singh",
//         //     emailId:"vikrantsinghan5@gmail.com",
//         //     password:"vikrant12334"
//         // })

//         // try{
//         //       await user.save()
//         // res.send("user saved successfu;lly")
//         // }
//         // catch(err){
//         //     res.status(400).send("there is sn error"+err)
//         // }

//     // creating the new instance of the user model
// })

// // finde user
// app.get("/user"  ,async(req , res)=>{
//     const userEmail = req.body.emailId

//     try{
//          const users = await  User.find({emailId:userEmail})
//          if(users.length===0){
//             res.status(404).send("user not found")
//          }
//          else{
//                res.send(users)
//          }

//     }
//     catch(err){
//         res.status(400).send("somrthign wen wrong"+err)
//     }

// })
// //feed api

// app.get("/feed" , (req, res)=>{

// })

// connectDB().then(() => {
//   console.log("daatbase connected successfully");
//   app.listen(3000, () => {
//     console.log("running on the 3000 port");
//   });
// }).catch(err=>{
//     console.log("getting the eror" + err)
// })

// const express = require("express");

// const app = express();
// const {adminAuth, userAuth} =require("./middlewares/auth")

// app.use("/user" ,userAuth )

// app.get("/user/editProfiledata" ,(req , res)=>{
//     res.send("user")
// } )

// app.get("/admin/deleteDate" , adminAuth,(req , res)=>{
//     res.send("deleting th user")
// })

// app.listen(3000, () => {
//   console.log("hehe chacha");
// });

// // app.get(
// //   "/user",
// //   (req, res , next) => {
// //     // route handler
// //     // res.send("rout handler 1");
// //     //kuch send nhi karenge  to atak jayega
// //     //after time out nothing will return
// //     // we have to send the response back
// //     next()
// //     res.send("chcha");
// //     console.log("pahla")

// //     console.log("dusra")
// //   },
// //   (req, res) => {
// //     // res.send("handling route from route handler 2");
// //   },
// // );

// // console.log("staring the project")

// // const express = require("express")

// // const app = express()

// // app.use("/test" , (req , res)=>{
// //     res.json("chacha")

// // })

// // app.listen(3000 , ()=>{
// //     console.log("server is runnning on the 3000")
// // })
// // app.get(
// //   "/user",
// // [  (req, res, next) => {
// //     // res.send("first route handler");
// //     next();
// //   },
// //   (req, res, next) => {
// //     // res.send("sec route handler");
// //     next();
// //   }],
// //   (req, res, next) => {
// //     // res.send("thir route handler");
// //     next();
// //   },
// //   (req, res, next) => {
// //     res.send("fourth route handler");
// //     // next();
// //   }
// // );

/*

app.get("/user" , (req , res)=>{
    res.send("thi is the hget ")
})


app.post("/user" , (req , res)=>{
    res.send("thsi is th epost")
})

app.put("/user" ,(req , res)=>{
    res.send("ths is the put")
})

app.patch("/user" , (req , res)=>{
    res.send("thsi is the patch")
})

app.delete("/user" , (req , res)=>{
    res.send("this is the delete-------------------------------------")
})




app.use("/"  , (req ,res)=>{
    res.send("this will run on every port")
})

*/

// //find user by emailk

// app.get("/user" ,async (req ,res)=>{
//     const email =req.body.email

//     try{

//         console.log(email)

//     const  user = await User.findOne({emailId:email})

//     if(!user){
//         res.status(404).send("user hi nhi h")
//     }
//         res.send(user)

//     }catch(err){
//         res.status(404).send("error hao pira")
//     }
// })
// //feed api

// app.get("/feed" ,async (req , res)=>{

//     try{
//     const user = await User.find({})
//     console.log(user)
//     res.send(user)
//     }
//     catch(err){
//          console.log(err);
//         res.status(500).send("thsi si error")
//     }

// })

// app.delete("/delete" ,async (req , res)=>{

//     const userId = req.body.userId

//     try{
//          await User.findByIdAndDelete({_id:userId})

//     res.send("user deleted")
//     }
//     catch(err){
//         res.status(404).send("there is some erorr in the de;ete")
//     }

// })

// app.patch("/user/:userId" ,async(req ,res)=>{
//     const userId = req.params.userId
//     const data = req.body

//     try{
//     const ALLOWED_UPDATES = ["firstName" , "lastName" , "age" , "gender" , "skills"]
//    const isupdateAllowed = Object.keys(data).every((k)=>{
//      return (ALLOWED_UPDATES.includes(k))
//    })

//    if(!isupdateAllowed){
//         throw new Error("there is somthing forbidden`")
//    }

//    if(data?.skills){
//     if(data.skills.length >6){
//         throw new Error("baap ka maal nhi h")
//     }
//    }

//     await  User.findOneAndUpdate({_id:userId} , data , {
//             returnDocument:"after",
//             runValidators:true
//         })
//         res.send("update successfully")
//     }
//     catch(err){
//         // console.log(err)
//     res.status(400).send(err.message)
//     }

// })

// app.get("/user" , (req ,res ,next)=>{
//     // res.send("this route handler 1")
//     next();
// },
// (req , res ,next)=>{
//     // res.send("thsi is the 2nd route handler")
//     next()
// } ,
// (req , res , next)=>{
//     res.send("thsi si the 3rd route handler")
//     next()
// },
// (req , res , next)=>{
//     res.send("thdis si the 4th route handler")
//     // next()
// }
// )
