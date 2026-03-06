export interface CreateUserDto {
    name: string,
    email: string,
    passowrd: string,
    role?: string,
}

export interface LoginDto {
    email: string,
    passowrd: string,
    confirmPassword: string
}