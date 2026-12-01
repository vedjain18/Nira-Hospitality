export declare const BRAND_TOKENS: {
    readonly name: "AUREVIA HOSPITALITY";
    readonly tagline: "Exceptional Stays. Seamless Operations.";
    readonly colors: {
        readonly olive: "#343E32";
        readonly oliveDeep: "#252F27";
        readonly ivory: "#F7F4ED";
        readonly linen: "#EAE4D8";
        readonly cream: "#FFFDF8";
        readonly gold: "#B69A65";
        readonly charcoal: "#252722";
        readonly stone: "#68655E";
        readonly success: "#2F5E44";
        readonly warning: "#8A5A19";
        readonly danger: "#8C2D36";
    };
};
export declare const ROLES: {
    readonly CUSTOMER: "CUSTOMER";
    readonly STAFF_RECEPTION: "STAFF_RECEPTION";
    readonly STAFF_HOUSEKEEPING: "STAFF_HOUSEKEEPING";
    readonly STAFF_MAINTENANCE: "STAFF_MAINTENANCE";
    readonly STAFF_FB: "STAFF_FB";
    readonly SUPERVISOR: "SUPERVISOR";
    readonly HR_MANAGER: "HR_MANAGER";
    readonly FINANCE_MANAGER: "FINANCE_MANAGER";
    readonly PROPERTY_MANAGER: "PROPERTY_MANAGER";
    readonly ADMIN: "ADMIN";
    readonly SUPER_ADMIN: "SUPER_ADMIN";
};
export type RoleName = (typeof ROLES)[keyof typeof ROLES];
export declare const STAFF_ROLES: RoleName[];
export declare const ADMIN_ROLES: RoleName[];
export declare const DEPARTMENTS: readonly ["RECEPTION", "HOUSEKEEPING", "FOOD_BEVERAGE", "MAINTENANCE", "SECURITY", "FINANCE", "HR", "MANAGEMENT"];
export type DepartmentCode = (typeof DEPARTMENTS)[number];
//# sourceMappingURL=constants.d.ts.map