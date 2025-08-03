const configNodemailer = {
  account: {
    user: "behera.anurag28@gmail.com",
    pass: "xzznfqbceiowscgy"
  },
  smtp: {
    host: "smtp.gmail.com", //smtp host of your email service// as example was used the Microsoft Outlook smtp service
    port: 587 //port of smtp service/ 587 is the most common
  },

  info: {
    from: '"Website form contact <your_email_user@example.com>"', // sender address
    // to: " <you_email_user01@email.com>, <you_email_user02@email.com>", // list of receivers // you can config more than one to receive it
    to: " <contact@anuragbehera.in>>", // list of receivers // you can config more than one to receive it
    subject: "New contact from the website"
  }
};
//Exports the configNodemailer to be used in sendNodemailer.js 
module.exports = configNodemailer;
