import nodemailer from "nodemailer";

const transporter =
  nodemailer.createTransport({
    service: "gmail",

    auth: {
      user:"yjpatel1275@gmail.com",
      pass:"mfmg bewi zddy blab",
    },
  });

const sendEmail =async (subject,text) => {

    const mailOptions = {
      from:"yjpatel1275@gmail.com",
      to:"yjpatel1275@gmail.com",
      subject,
      text,

    };

    await transporter.sendMail(mailOptions);

};

export default sendEmail;
