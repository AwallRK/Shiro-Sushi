async function errorHandler(err, req, res, next) {
  console.log(err)
  let code = 500;
  let message = "Internal Server Error";

  const { name } = err;

  if (name === "SequelizeValidationError") {
    code = 400;
    const error = {}
        err.errors.forEach(el=>{
            if(error[el.path]) {
                error[el.path] = el.message
            } else {
                error[el.path] = el.message
            }
        })

        message = error
  } else if (name === "Data not Found" ) {
    code = 404;
    message = "Error not Found";
  } else if (name === "Bad Request" || name === 'SequelizeDatabaseError') {
    code = 400;
    message = "Bad Request";
  } else if (name === "invalidToken" || name === "JsonWebTokenError") {
    code = 401;
    message = "Access Token is Invalid";
  } else if (name === "JsonWebTokenError") {
    code = 401;
    message = "JWT Error";
  } else if (name === 'Forbidden') {
    code = 403
    message = `You Don't Have Access`
  } else if (name ===  "Password must be filled min 5 character"){
    code = 400;
    message =  "Password must be filled min 5 character"
  } else if (name === "Invalid username/password") {
    code = 401;
    message = "Invalid username/password"
  }

  res.status(code).json({
    statusCode: code,
    message: message,
  });
}

module.exports = errorHandler;
