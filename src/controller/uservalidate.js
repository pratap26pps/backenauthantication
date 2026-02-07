import user from "../model/user";

export const userValidate = async(req, res) => {
    if(req.method !== "POST"){
        return res.status(400).json({message: "Invalid request method"});
    }
     try{
       const {name, email} = req.body;
       if(!name || !email){
           return res.status(400).json({message: "All fields are required"});
       }
       const user = new user({name, email});
       await user.save();
       return res.status(200).json({message: "User created successfully"});

     } catch(error){
        console.log(error);
     }
}

export const getUser = async(req, res) => {
    if(req.method !== "GET"){
        console.log("Invalid request method");
        return res.status(400).json({message: "Invalid request method"});
    }
    const users = await user.find();
    return res.status(200).json(users);
}