import { Address } from "../Models/Address.js";

export const addAddress =async (req,res)=>{
    let {fullName,mobileNo,pincode,address,landmark,alternateMobileNo,latitude ,longitude}=req.body;

    let userId=req.user;
    let userAddress = await Address.create(
       { userId,
        fullName,
        mobileNo,
        pincode,
        address,
        landmark,
        alternateMobileNo,
        latitude,
        longitude,
    }
    );
    res.json({message:"Address added",userAddress,success:true});
};

export const getAddress = async (req, res) => {
    try {
     
        let addresses = await Address.find({ userId: req.user });

       
        if (addresses.length >1) {
          
            const latestAddress = addresses[0];
       
            const previousAddress = addresses[addresses.length-1];

           

            res.json({ message: 'Address fetched', userAddress: previousAddress });
        } else if (addresses.length === 1) {
          
            res.json({ message: 'Only one address available', userAddress: addresses[0] });
        } else {
           
            res.status(404).json({ message: 'No addresses found' });
        }
    } catch (error) {
        console.error('Error fetching addresses:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

