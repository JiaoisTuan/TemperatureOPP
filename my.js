class Temperature{
    constructor(c) {
     this.c=c

    }
    getConvertF(){
        if(this.c<-273){
            return false
        }
        return (this.c *1.8)+32
    }
    getConvertK(){
        if(this.c<-273){
            return false
        }
        return this.c+273
    }
}
function Action(){
    let temperature=new Temperature(30)
    document.getElementById("result").innerHTML=`Độ F là : ${temperature.getConvertF()} <br> 
Độ K là : ${temperature.getConvertK()}`

}
Action()