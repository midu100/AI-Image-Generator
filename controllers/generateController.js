const generateImg = async(req,res)=>{
    try {
        const {prompt,model = "flux"} = req.body
        const encodedPrompt = encodeURIComponent(prompt);

        if (!prompt) return res.status(400).json({success: false,message: "Prompt is required",});

        // Add a random seed and nologo=true for reliable fresh images
        const seed = Math.floor(Math.random() * 1000000);
        const sourceUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?model=${model}&nologo=true&seed=${seed}`;
        
        console.log("Fetching image from:", sourceUrl);

        // Fetch the image from the backend to bypass browser restrictions (Adblockers/CORS)
        const response = await fetch(sourceUrl);
        if (!response.ok) {
            throw new Error(`Failed to fetch from Pollinations API: ${response.statusText}`);
        }

        // Convert the image to base64 so it loads instantly in the browser without adblocker interference
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Image = `data:${response.headers.get('content-type') || 'image/jpeg'};base64,${buffer.toString('base64')}`;

        res.status(200).json({
            success: true,
            prompt,
            model,
            imgUrl: base64Image,
            sourceUrl: sourceUrl
        });
    } 
    catch (error) {
       console.log(error)  
       res.status(500).json({success: false,message: error.message,});  
    }
}

module.exports={generateImg}