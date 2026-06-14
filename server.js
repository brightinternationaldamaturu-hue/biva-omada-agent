require("dotenv").config();



console.log({

  username:
    process.env.OMADA_USERNAME,

  passwordSet:
    !!process.env.OMADA_PASSWORD,

  clientIdSet:
    !!process.env.OMADA_CLIENT_ID,

  omadacId:
    process.env.OMADA_ID

});





const express = require("express");
const axios = require("axios");
const https = require("https");

const app = express();

let accessToken = "";
let refreshToken = "";





app.get("/", (req, res) => {

  res.json({

    success: true,

    service: "BIVA Omada Agent",

    status: "online"

  });

});





async function getAccessToken() {

  const loginResponse =
    await axios.post(

      `${process.env.OMADA_URL}/openapi/authorize/login?client_id=${process.env.OMADA_CLIENT_ID}&omadac_id=${process.env.OMADA_ID}`,

      {
        username:
          process.env.OMADA_USERNAME,

        password:
          process.env.OMADA_PASSWORD
      },

      {
        httpsAgent:
          new https.Agent({
            rejectUnauthorized:false
          })
      }

    );

  const csrfToken =
    loginResponse.data.result.csrfToken;

  const sessionId =
    loginResponse.data.result.sessionId;

  const codeResponse =
    await axios.post(

      `${process.env.OMADA_URL}/openapi/authorize/code?client_id=${process.env.OMADA_CLIENT_ID}&response_type=code&omadac_id=${process.env.OMADA_ID}`,

      {},

      {

        headers: {

          "Csrf-Token":
            csrfToken,

          Cookie:
            `TPOMADA_SESSIONID=${sessionId}`

        },

        httpsAgent:
          new https.Agent({
            rejectUnauthorized:false
          })

      }

    );

  const authCode =
    codeResponse.data.result;

  const tokenResponse =
    await axios.post(

      `${process.env.OMADA_URL}/openapi/authorize/token?grant_type=authorization_code&code=${authCode}`,

      {

        client_id:
          process.env.OMADA_CLIENT_ID,

        client_secret:
          process.env.OMADA_CLIENT_SECRET

      },

      {

        httpsAgent:
          new https.Agent({
            rejectUnauthorized:false
          })

      }

    );

  accessToken =
    tokenResponse.data
    .result
    .accessToken;

  refreshToken =
    tokenResponse.data
    .result
    .refreshToken;

  return accessToken;

}













app.use(express.json());

app.get("/health", (req, res) => {

  res.json({

    success:true,

    message:
      "BIVA Omada Agent Online"

  });

});









app.get(
  "/omada/login",
  async (req, res) => {

    try {

      const response =
        await axios.post(

          `${process.env.OMADA_URL}/openapi/authorize/login?client_id=${process.env.OMADA_CLIENT_ID}&omadac_id=${process.env.OMADA_ID}`,

          {
            username:
              process.env.OMADA_USERNAME,

            password:
              process.env.OMADA_PASSWORD
          },

          {
            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })
          }

        );

      res.json({
        success:true,
        data:response.data
      });

    }

    catch(err){

      res.status(500).json({
        success:false,
        error:
          err.response?.data ||
          err.message
      });

    }

  }
);






app.get(
  "/omada/code",
  async (req, res) => {

    try {

      const loginResponse =
        await axios.post(

          `${process.env.OMADA_URL}/openapi/authorize/login?client_id=${process.env.OMADA_CLIENT_ID}&omadac_id=${process.env.OMADA_ID}`,

          {
            username:
              process.env.OMADA_USERNAME,

            password:
              process.env.OMADA_PASSWORD
          },

          {
            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })
          }

        );

      const csrfToken =
        loginResponse.data.result.csrfToken;

      const sessionId =
        loginResponse.data.result.sessionId;

      const codeResponse =
        await axios.post(

          `${process.env.OMADA_URL}/openapi/authorize/code?client_id=${process.env.OMADA_CLIENT_ID}&response_type=code&omadac_id=${process.env.OMADA_ID}`,

          {},

          {
            headers: {

              "Csrf-Token":
                csrfToken,

              Cookie:
                `TPOMADA_SESSIONID=${sessionId}`

            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })

          }

        );

      res.json(
        codeResponse.data
      );

    }

    catch(err){

      console.log(
        err.response?.data ||
        err.message
      );

      res.status(500).json({

        success:false,

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);








app.get(
  "/omada/token",
  async (req, res) => {



    try {

      // STEP 1 - LOGIN

      const loginResponse =
        await axios.post(

          `${process.env.OMADA_URL}/openapi/authorize/login?client_id=${process.env.OMADA_CLIENT_ID}&omadac_id=${process.env.OMADA_ID}`,

          {
            username:
              process.env.OMADA_USERNAME,

            password:
              process.env.OMADA_PASSWORD
          },

          {
            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })
          }

        );

      const csrfToken =
        loginResponse.data.result.csrfToken;

      const sessionId =
        loginResponse.data.result.sessionId;






console.log(
  JSON.stringify(
    loginResponse.data,
    null,
    2
  )
);







      // STEP 2 - GET AUTH CODE

      const codeResponse =
        await axios.post(

          `${process.env.OMADA_URL}/openapi/authorize/code?client_id=${process.env.OMADA_CLIENT_ID}&response_type=code&omadac_id=${process.env.OMADA_ID}`,

          {},

          {

            headers: {

              "Csrf-Token":
                csrfToken,

              Cookie:
                `TPOMADA_SESSIONID=${sessionId}`

            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })

          }

        );

      const authCode =
        codeResponse.data.result;

        



        console.log(
  "ACCESS TOKEN:",
  accessToken
);







      // STEP 3 - GET ACCESS TOKEN

      const tokenResponse =
        await axios.post(

          `${process.env.OMADA_URL}/openapi/authorize/token?grant_type=authorization_code&code=${authCode}`,

          {

            client_id:
              process.env.OMADA_CLIENT_ID,

            client_secret:
              process.env.OMADA_CLIENT_SECRET

          },

          {

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })

          }

        );

  accessToken =
  tokenResponse.data
  .result
  .accessToken;


  refreshToken =
  tokenResponse.data
  .result
  .refreshToken;

      res.json(
        tokenResponse.data
      );

    }

    catch(err){

      console.log(
        err.response?.data ||
        err.message
      );

      res.status(500).json({

        success:false,

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);





app.get(
  "/omada/sites",
  async (req, res) => {

try {

  const accessToken =
    await getAccessToken();
const response =
        await axios.get(

          `${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites?pageSize=10&page=1`,

          {

            headers: {

              Authorization:
                `AccessToken=${accessToken}`

            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })

          }

        );

      res.json(
        response.data
      );

    }

    catch(err){

      console.log(
        err.response?.data ||
        err.message
      );

      res.status(500).json({

        success:false,

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);







app.get(
  "/omada/clients",
  async (req, res) => {

    try {

      const accessToken =
        await getAccessToken();

      const response =
        await axios.get(

          `${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/clients?pageSize=100&page=1`,

          {

            headers: {

              Authorization:
                `AccessToken=${accessToken}`

            },

            httpsAgent:
              new https.Agent({

                rejectUnauthorized:false

              })

          }

        );

      res.json(
        response.data
      );

    }

    catch(err){

      console.log(
        err.response?.data ||
        err.message
      );

      res.status(500).json({

        success:false,

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);









app.get(
  "/omada/user/:voucherCode",
  async (req, res) => {

    try {

      const voucherCode =
        req.params.voucherCode;

      const accessToken =
        await getAccessToken();

      const response =
        await axios.get(

          `${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/clients?pageSize=100&page=1`,

          {

            headers: {

              Authorization:
                `AccessToken=${accessToken}`

            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })

          }

        );

      const clients =
        response.data.result.data;

      const client =
        clients.find(c =>

          c.authInfo &&
          c.authInfo.length > 0 &&
          c.authInfo[0].info === voucherCode

        );

      if(!client){

        return res.json({

          success:false,

          message:
            "Voucher not active"

        });

      }

      res.json({

        success:true,

        client

      });

    }

    catch(err){

      res.status(500).json({

        success:false,

        error:
          err.message

      });

    }

  }
);








app.get(
  "/api/internet/status/:voucherCode",
  async (req, res) => {

    try {

      const voucherCode =
        req.params.voucherCode;

      const accessToken =
        await getAccessToken();

      const response =
        await axios.get(
          `${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/clients?pageSize=100&page=1`,
          {
            headers:{
              Authorization:
                `AccessToken=${accessToken}`
            },
            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })
          }
        );

      const client =
        response.data.result.data.find(

          c =>
            c.authInfo &&
            c.authInfo.length > 0 &&
            c.authInfo[0].info === voucherCode

        );

      if(!client){

        return res.json({
          online:false
        });

      }

      res.json({

        online:true,

        device:
          client.name,

        ip:
          client.ip,

        download:
          client.trafficDown,

        upload:
          client.trafficUp,

        signal:
          client.signalLevel,

        ssid:
          client.ssid

      });

    }

    catch(err){

      res.status(500).json({
        success:false,
        error:err.message
      });

    }

  }
);








app.get(
  "/omada/authed-records",
  async (req, res) => {

    try {

      const accessToken =
        await getAccessToken();

      const response =
        await axios.get(

`${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/hotspot/authed-records?page=1&pageSize=100`,

          {
            headers:{
              Authorization:
                `AccessToken=${accessToken}`
            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })
          }

        );

      res.json(
        response.data
      );

    }

    catch(err){

      res.status(500).json({

        success:false,

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);








app.get(
  "/omada/voucher-groups",
  async (req, res) => {

    try {

      const accessToken =
        await getAccessToken();

      const response =
        await axios.get(

          `${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/hotspot/voucher-groups?page=1&pageSize=100`,

          {
            headers:{
              Authorization:
                `AccessToken=${accessToken}`
            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })
          }

        );

      res.json(response.data);

    }

    catch(err){

      res.status(500).json({
        error:
          err.response?.data ||
          err.message
      });

    }

  }
);







app.get(
  "/omada/group/:groupId",
  async (req, res) => {

    try {

      const accessToken =
        await getAccessToken();

      const response =
        await axios.post(

`${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/hotspot/vouchers/batch/print`,

          {

            type: 0,

            groupId:
              req.params.groupId

          },

          {

            headers: {

              Authorization:
                `AccessToken=${accessToken}`

            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })

          }

        );

      res.json(
        response.data
      );

    }

    catch(err){

      res.status(500).json({

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);






app.post(
  "/omada/authorize-client",
  async (req, res) => {

    try {

      const {
        clientMac
      } = req.body;

      const accessToken =
        await getAccessToken();

      const response =
        await axios.post(

`${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/hotspot/clients/${clientMac}/auth`,

          {},

          {

            headers: {

              Authorization:
                `AccessToken=${accessToken}`

            },

            httpsAgent:
              new https.Agent({
                rejectUnauthorized:false
              })

          }

        );

      res.json({

        success:true,

        data:
          response.data

      });

    }

    catch(err){

      console.log(
        err.response?.data ||
        err.message
      );

      res.status(500).json({

        success:false,

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);





app.post(
  "/omada/disconnect-client",
  async (req, res) => {

    try {

      const { authId } =
        req.body;

      const accessToken =
        await getAccessToken();

      const response =
        await axios.post(

`${process.env.OMADA_URL}/openapi/v1/${process.env.OMADA_ID}/sites/6a141d2551fe3972e45dc6a9/hotspot/authed-records/${authId}/disconnect`,

        {},

        {
          headers: {
            Authorization:
              `AccessToken=${accessToken}`
          },
          httpsAgent:
            new https.Agent({
              rejectUnauthorized:false
            })
        }

      );

      res.json({
        success:true,
        data:response.data
      });

    }

    catch(err){

      res.status(500).json({

        success:false,

        error:
          err.response?.data ||
          err.message

      });

    }

  }
);





const PORT =
  process.env.PORT || 5050;

app.listen(PORT, () => {

  console.log(
    `Agent running on ${PORT}`
  );

});