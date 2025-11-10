const cl = console.log;

function loginToApp () {
    setTimeout(() => {
        let error = Math.random() > .5 ? false : true;

        if(!error){
            cl(`Login Successfully !!!`);
            redirectedToDashboard();
        }else{
            cl(`Invalid email or password !!!`)
        }
    },2500)
}


function redirectedToDashboard() {
    cl(`redirected to dashboard !!!`);
}
loginToApp();