import {Request, Response} from "express";
import {T} from "../libs/types/common";
import MemberService from "../models/Member.service"

const restaurantController: T  = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        res.send("Home Page");
    } catch(err) {
        console.log("Error on goHome: ", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        res.send("LOGIN page");
    } catch(err) {
        console.log("Error on goLogin: ", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        res.send("SIGNUP page");
    } catch(err) {
        console.log("Error on goSignup: ", err);
    }
};

export default restaurantController;