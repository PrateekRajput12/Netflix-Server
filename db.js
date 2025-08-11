const mongoose = require("mongoose");

exports.Database = function Database() {
  mongoose.set('strictQuery', false);
  mongoose
    .connect("mongodb+srv://ficredinn:ssgh0yxnBOvWwkY9@jobportal.4ufj5.mongodb.net/?retryWrites=true&w=majority&appName=netflix", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })


    .then(() => {
      console.log("DB Connetion Successfull");
    })
    .catch((err) => {
      console.log(err.message);
    });
}
