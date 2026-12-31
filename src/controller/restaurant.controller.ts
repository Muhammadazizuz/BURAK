import {Request, Response} from "express";
import {T} from "../libs/types/common";
import MemberService from "../models/Member.service";
import { MemberInput, LoginInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";

const restaurantController: T  = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("GoHome");
        res.send("Home Page");
        //send | json | redirect | end | render
    } catch(err) {
        console.log("Error on goHome: ", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        console.log("getLogin");
        res.send("LOGIN page");
    } catch(err) {
        console.log("Error on getLogin: ", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup");
        res.send("SIGNUP page");
    } catch(err) {
        console.log("Error on getSignup: ", err);
    }
};

restaurantController.processLogin = async (req: Request, res: Response) => {
    try {
        console.log("processLogin");
        console.log("body: ", req.body);
        const input: LoginInput = req.body;

        const memberService = new MemberService();
        const result = await memberService.processLogin(input);

        res.send(result);
    } catch(err) {
        console.log("Error on processLogin: ", err);
        res.send(err);
    }
};

restaurantController.processSignup = async (req: Request, res: Response) => {
    try {
        console.log("processSignup");
        //2
        //Post faqat request bodysidan iborat
        const newMember: MemberInput = req.body;
        //default qiymat 
        newMember.memberType = MemberType.RESTAURANT;

        //1
        const memberService = new MemberService();
        const result = await memberService.processSignup(newMember);

        res.send(result);
    } catch(err) {
        console.log("Error on processSignup: ", err);
        res.send(err);
    }
};

export default restaurantController;