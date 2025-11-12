import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
export const authMiddleWare = (req, res, next) => {
    try {
        const header = req.headers["authorization"];
        if (!header) {
            return res.status(403).json({
                message: "Authorization is not there"
            });
        }
        const decode = jwt.verify(header, process.env.JWT_SECRECT);
        if (!decode) {
            return res.status(403).json({
                message: "Verify not done",
            });
        }
        //@ts-ignore
        if (decode) {
            //@ts-ignore
            req.userId = decode.id;
            //@ts-ignore
            next();
        }
        if (!decode) {
            return res.status(403).json({
                message: "Something error in authorization"
            });
        }
    }
    catch (e) {
        console.log(e);
        return res.status(403).json({
            message: "Something went wrong",
        });
    }
};
//# sourceMappingURL=middleware.js.map