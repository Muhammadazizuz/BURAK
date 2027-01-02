import MemberModel from "../schema/Member.schema"
import {Member, MemberInput, LoginInput} from "../libs/types/member"
import Errors, {HttpCode, Message} from "../libs/Errors"
import { MemberType } from "../libs/enums/member.enum";
import * as bcrypt from "bcryptjs";

class MemberService {

    //service modelga xizmat qiluvchi schema chaqirib olinadi
    private readonly memberModel;

    constructor(){
        this.memberModel = MemberModel;
    }



    //-=-==-=-=-=-=-=-=
    //REACT SPA
    //-=-==-=-=-=-=-=-=

    public async signup(input: MemberInput): Promise<Member>{
        const salt = await bcrypt.genSalt();
        input.memberPassword = await bcrypt.hash(input.memberPassword, salt);

        
        try {
        const result = await this.memberModel.create(input);
        result.memberPassword = "";
        return result.toJSON();
        } catch(err) {
            console.error("Error, model.signup", err)
            throw new Errors(HttpCode.BAD_REQUEST, Message.USED_NICK_PHONE);
        }
        
    }

    public async login(input: LoginInput) : Promise<Member>{
        
        const member = await this.memberModel
            .findOne(
                {memberNick: input.memberNick}, 
                {memberNick: 1, memberPassword: 1}
            )
            .exec();

        if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK)
        
        const isMatch = await bcrypt.compare(
            input.memberPassword,
            member.memberPassword
        )
        
        if (!isMatch){
            throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD)
        }

        return await this.memberModel.findById(member._id).lean().exec();
        

    }



    //-==-=-=-=-=-=--
    //BSSR
    //-=-=-=-=-=-=-=-


    //Promise faqat async func'lar uchun
     public async processSignup(input: MemberInput): Promise<Member>{
        //2
        //db da Restaurant bor yo'qligini tekishirish:
        const exist = await this.memberModel
            .findOne({ memberType: MemberType.RESTAURANT})
            .exec(); //keyingi query kutilmaydi va resurs tejay
        //agar 1-user hosil qilingan bo'lsa, keyingisiga yo'l qo'yilmaydi
        if (exist) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);

        console.log("before salt: ", input.memberPassword);
        const salt = await bcrypt.genSalt();
        input.memberPassword = await bcrypt.hash(input.memberPassword, salt);
        console.log("after salt: ", input.memberPassword);

        //1
        try {//one way:
        //member input db da hosil qilinib ushbuda qaytariladi:
        const result = await this.memberModel.create(input);
        //other way:
        // const tempResult = new this.memberModel(input);
        // const result = await tempResult.save();
        result.memberPassword = "";
        return result;
        } catch(err) {
            throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
        }
        
    }

    public async processLogin(input: LoginInput) : Promise<Member>{
        const member = await this.memberModel
            .findOne(
                {memberNick: input.memberNick}, 
                {memberNick: 1, memberPassword: 1}
            )
            .exec();

        if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK)
        
        const isMatch = await bcrypt.compare(
            input.memberPassword,
            member.memberPassword
        )
        
            // const isMatch = input.memberPassword === member.memberPassword;
        // console.log("isMatch", isMatch);

        if (!isMatch){
            throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD)
        }

        return await this.memberModel.findById(member._id).exec();
        

    }

}

export default MemberService;