import {Request, Response} from "express";
import {T} from "../libs/types/common";
import MemberService from "../models/Member.service"

const restaurantController: T  = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("GoHome");
        res.send("Home Page");
    } catch(err) {
        console.log("Error on goHome: ", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        console.log("getLogin");
        res.send("LOGIN page");
    } catch(err) {
        console.log("Error on goLogin: ", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup");
        res.send("SIGNUP page");
    } catch(err) {
        console.log("Error on goSignup: ", err);
    }
};

export default restaurantController;