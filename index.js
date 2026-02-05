const { SMTPServer } = require("smtp-server");

const server =new SMTPServer({

onConnect(session, callback){
    console.log(`onConnect`, session.id)
    // callbackb(new Error('cannot accept '))
     callback()//accept connect
},

onMailFrom(address, session, callback){
    console.log(`onMailFrom`,address.address, session.id)
    callback()
},

onRcptTo(address,session,callback){
console.log(`onRcptTo`,address.address, session.id)
callback()
},

onData(stream,session,callback){
    stream.on('data',(data)=> console.log(`onData ${data.toString()}`))
    stream.on('end',callback)
}

});
 
server.listen(25, () => {
  console.log("SMTP server running on port 25");
});