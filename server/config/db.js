import mongoose from 'mongoose'

const connectdb = async()=>{
    try{
        await mongoose.connect(process.env.Mongo_URL)
        console.log('Mongoose is connected suceffuly')
    }catch(error){
        console.log(`Error: ${error.message}`)
    }
}
export default connectdb