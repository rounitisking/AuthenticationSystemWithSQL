 const errorResponse = async (req , res , msg)=>{
    success : false
    res.status(400).json(msg)
}
 const successResponse = async (req , res , msg)=>{
    success : true
    res.status(200).json(msg)
}

export {errorResponse , successResponse}