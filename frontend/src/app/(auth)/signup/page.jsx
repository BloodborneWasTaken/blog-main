'use client';


import { useForm , submitHandler } from 'react-hook-form'; 
import {yupResolver} from '@hookform/resolvers/yup'; 
import * as yup from 'yup';
import RHFTextField from '@/ui/RHFTextField';



const schema = yup.object({
  name: yup.string().required("نام اجباری می باشد").max(25).min(3, "نام حداقل باید سه حرف باشد"),
  email: yup.string().email("ایمیل معتبر نمی باشد").required("ایمیل اجباری می باشد"),
  password :yup.string().required("پسورد لازم است").min(4 , "پسورد حداقل باید 4 کاراکتر باشد")
})



function Signup() {

const {
  register,
  handleSubmit,
  formState : {errors , isLoading}
} = useForm({
  resolver : yupResolver(schema),
mode: 'onTouched'
})

const onsubmit = (data) => {
  console.log("Form Data:" , data);
}
  return (
    <div >

      <form action="" onSubmit={handleSubmit(onsubmit)} className=" space-y-10">
        <RHFTextField
          label="نام و نام خانوادگی"
          name="name"
          register={register}
          isRequired
          errors={errors}
        />
        <RHFTextField
          label="ایمیل"
          name="email"
          register={register}
          isRequired
          errors={errors}
          dir="ltr"
        />

        <RHFTextField
          label="رمز عبور"
          name="password"
          register={register}
          type="password"
          isRequired
          errors={errors}
        />

        <button
          type="submit"
          className="py-3 px-4 btn btn--primary rounded-xl w-full"
>
          ورود
        </button>
      </form>
    </div>
  );
}

export default Signup;
