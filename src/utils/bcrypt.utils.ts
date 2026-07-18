import bcrypt from 'bcrypt';

//! hash password
export const hashPassword=async(password:string)=>{
  try {
    const salt=await bcrypt.genSalt(10);
    const hash=await bcrypt.hash(password,salt);
    return hash;
  } catch (error) {
    console.log(error);
     throw new Error("something went wrong");
  }
}

//! compare password

export const comparePassword=async(password:string,hashedPassword:string)=>{
    try {
        return await bcrypt.compare(password,hashedPassword);
    } catch (error) {
         throw new Error("something went wrong");
    }
};