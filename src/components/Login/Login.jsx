import { Button, Modal, message } from "antd";
import { useForm } from "react-hook-form";
import React, { useState } from "react";
import InputMask from "react-input-mask";

function Login({ Text, Icon }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState("login");
  const [phone, setPhone] = useState("+998");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm();

  const handlePhoneChange = (e, fieldName) => {
    let val = e.target.value.replace(/[^\d+]/g, "");
    if (!val.startsWith("+998")) {
      val = "+998" + val.replace(/^(\+998)?/, "");
    }
    if (val.length > 13) val = val.slice(0, 13);
    setPhone(val);
    setValue(fieldName, val, { shouldValidate: true });
  };

  const onLogin = (data) => {
    setLoading(true);
    setTimeout(() => {
      console.log("Login telefon:", data.numberPhone);
      console.log("Login parol:", data.password);
      message.success("Подтверждено ✅");
      setIsModalOpen(false);
      reset();
      setLoading(false);
      setStep("login");
    }, 1000);
  };

  const onRegister = (data) => {
    setLoading(true);
    setTimeout(() => {
      console.log("Register ism:", data.name);
      console.log("Register telefon:", data.numberPhone);
      console.log("Register parol:", data.password);
      message.success("Регистрация успешна ✅");
      setStep("login");
      reset();
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <div
        className="flex gap-2 items-center cursor-pointer"
        onClick={() => {
          setIsModalOpen(true);
          setStep("login");
        }}
      >
        {Icon}
        <p>{Text}</p>
      </div>
    
      <Modal
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          reset();
          setPhone("+998"); 
          setStep("login");
        }}
        footer={null}
      >
        {step === "login" && (
          <form onSubmit={handleSubmit(onLogin)}>
            <h2 className="text-2xl text-center font-bold mb-4">
              Войти в систему
            </h2>

            <div className="flex flex-col gap-2 mb-3">
              <label>Ваш номер телефона</label>
              <InputMask
                mask="+998 (99) 999-99-99"
                value={phone}
                onChange={(e) => handlePhoneChange(e, "numberPhone")}
              >
                {(inputProps) => (
                  <input
                    {...inputProps}
                    type="tel"
                    className="p-2 border rounded-lg border-red-400"
                    placeholder="+998 (__) ___-__-__"
                  />
                )}
              </InputMask>
              {errors.numberPhone && (
                <p className="text-red-500">
                  необходимо заполнить поле номер телефона
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 mb-3">
              <label>Пароль</label>
              <input
                type="password"
                className="p-2 border rounded-lg border-red-400"
                {...register("password", { required: true })}
                placeholder="Пароль"
              />
              {errors.password && (
                <p className="text-red-500">необходимо заполнить поле Пароль</p>
              )}
            </div>

            <Button
              htmlType="submit"
              size="large"
              loading={loading}
              style={{
                backgroundColor: "red",
                fontSize: 22,
                color: "white",
                marginTop: 10,
                width: "100%",
                padding: 30,
              }}
            >
              Войти
            </Button>
            <Button
              type="default"
              size="large"
              style={{
                fontSize: 22,
                marginTop: 10,
                width: "100%",
              }}
              onClick={() => {
                reset();
                setPhone("+998");
                setStep("register");
              }}
            >
              Регистрация
            </Button>
          </form>
        )}

        {step === "register" && (
          <form onSubmit={handleSubmit(onRegister)}>
            <h2 className="text-2xl text-center font-bold mb-4">Регистрация</h2>

            <div className="flex flex-col gap-2 mb-3">
              <label>Ваше имя</label>
              <input
                className="p-2 border rounded-lg border-red-400"
                {...register("name", { required: true })}
                placeholder="Имя"
              />
              {errors.name && (
                <p className="text-red-500">необходимо заполнить поле имя</p>
              )}
            </div>

            <div className="flex flex-col gap-2 mb-3">
              <label>Ваш номер телефона</label>
              <InputMask
                mask="+998 (99) 999-99-99"
                value={phone}
                onChange={(e) => handlePhoneChange(e, "numberPhone")}
              >
                {(inputProps) => (
                  <input
                    {...inputProps}
                    type="tel"
                    className="p-2 border rounded-lg border-red-400"
                    placeholder="+998 (__) ___-__-__"
                  />
                )}
              </InputMask>
              {errors.numberPhone && (
                <p className="text-red-500">
                  необходимо заполнить поле номер телефона
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 mb-3">
              <label>Пароль</label>
              <input
                type="password"
                className="p-2 border rounded-lg border-red-400"
                {...register("password", { required: true })}
                placeholder="Пароль"
              />
              {errors.password && (
                <p className="text-red-500">необходимо заполнить поле Пароль</p>
              )}
            </div>

            <Button
              htmlType="submit"
              size="large"
              loading={loading}
              style={{
                backgroundColor: "red",
                fontSize: 22,
                color: "white",
                marginTop: 10,
                width: "100%",
                padding: 30,
              }}
            >
              Зарегистрироваться
            </Button>
            <Button
              type="default"
              size="large"
              style={{
                fontSize: 22,
                marginTop: 10,
                width: "100%",
              }}
              onClick={() => {
                reset();
                setPhone("+998"); 
                setStep("login");
              }}
            >
              Назад к входу
            </Button>
          </form>
        )}
      </Modal>
    </>
  );
}

export default Login;
