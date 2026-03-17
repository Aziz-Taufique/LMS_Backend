export interface CreateUserDto {
    name: string,
    email: string,
    password: string,
}

export interface LoginDto {
    email: string,
    passowrd: string,
    confirmPassword: string
}