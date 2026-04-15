import ip from "ip";
import app from "./app";
import { env } from "./config/env";

app.listen(env.PORT, () => {
    
  console.log(`Server running at http://${ip.address()}:${env.PORT}`);
});