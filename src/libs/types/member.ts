import {ObjectId} from "mongoose";
import { MemberStatus, MemberType } from "../enums/member.enum";

//db dan qaytadigan ma'lumotlar
export interface Member {
    _id : ObjectId;
    memberType: MemberType;
    memberStatus: MemberStatus;
    memberNick: string;
    memberPhone: string;
    memberPassword?: string; //
    memberAddress?: string;
    memberDesc?: string;
    memberImage?: string;
    memberPoints: number;
    createdAt: Date; // 
    updatedAt: Date; //
}

//db ga jo'natiladigan ma'lumotlar
export interface MemberInput {
    memberType?: MemberType;
    memberStatus?: MemberStatus;
    memberNick: string;
    memberPhone: string;
    memberPassword: string;
    memberAddress?: string;
    memberDesc?: string;
    memberImage?: string;
    memberPoints?: number;
    }


export interface LoginInput{
    memberNick: string;
    memberPassword: string; 
}