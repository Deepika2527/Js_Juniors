function display(){
        console.log("HI, Welcome to the Js Functions Class");
        
    }
    
    // display()
    console.log(display());
    console.log(typeof(display()));
    

    console.log("Function with return keyword");
    function display1(){
        console.log("HI, Welcome to the Js Functions Class-display1");
        return 1234567
        // console.log("This is after return");
        
        
    }
    display1()
    console.log(display1());
    console.log("The typeof this function display1()", typeof(display1()));
    


    function add(a,b){
        let c = a+b;
        // console.log("The resukt is: ", c);
        // return "Im Done"
        return "The value is " + c
        
    }
    // console.log(add(10,10));   
    
    let a1 = add(10,20)
    console.log(a1);
    
    // we can use 2 ways for the calling the function with return statement


    function statusFun(name,mode){
        return "HI "+ name + " My classes are in " + mode +" mode."
        
    }
    let mes = statusFun("Rachel","online")
    let mes1 = statusFun("Madhav","online")
    
    console.log(mes);
    console.log(typeof(mes));
    
    console.log(mes1);