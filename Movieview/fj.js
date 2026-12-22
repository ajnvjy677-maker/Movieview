async function getApi(){
    try{
        const apidata = await fetch("https://api.themoviedb.org/3/trending/movie/week?api_key=959755329a2052ade06098669cf0196c")
        const data = await apidata.json()
        console.log(data)
        return data
    }
    catch(error){
        console.log(error)
    }
}

getApi()