import { Context } from "../models/Context";

class ContextRepository {

    private context: Context = {};

    save(data: Partial<Context>) {
        this.context = {
            ...this.context,
            ...data
        };
    }

    getContext(): Context {
        return this.context;
    }

    clear(): void {
        this.context = {};
    }
}

export default new ContextRepository();