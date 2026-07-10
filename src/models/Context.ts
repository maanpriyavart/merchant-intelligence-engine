import { Merchant } from "./Merchant";
import { Trigger } from "./Trigger";
import { Customer } from "./Customer";
import { Category } from "./Category";

export interface Context {
    merchant?: Merchant;
    category?: Category;
    trigger?: Trigger;
    customer?: Customer;
}