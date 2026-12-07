import classNames from "classnames";
import GridForm from "components/GridForm";
import Input from "components/Input";
import { useEffect, useState } from "react";
import {
  Emaster,
  nameMaster,
  SelfChangeSecretProps,
  useInitMaster,
} from "./init";

const SelfChangeSecret = (props: SelfChangeSecretProps) => {
  const { formReturn } = props;
  const {
    control,
    setValue,
    watch,
    formState: { errors },
    clearErrors,
  } = formReturn;
  const errorsRoot = errors.master;
  const master = watch("master");
  const initMaster = useInitMaster();
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  const handleEyeClick = (num: number) => () => {
    if (num === 0) {
      setShow(!show);
    }
    if (num === 1) {
      setShow1(!show1);
    }
    if (num === 2) {
      setShow2(!show2);
    }
  };

  useEffect(() => {
    clearErrors("master");
    setValue("master", initMaster);
  }, []);

  const rows = [
    {
      fields: [
        {
          title: "現行密碼",
          hdStyle: { width: "20%" },
          child: (
            <div style={{ position: "relative" }}>
              <Input
                type={!show ? "password" : "text"}
                control={control}
                name={nameMaster(Emaster.currentSecret)}
                error={errorsRoot?.currentSecret}
                required
              />
              <div
                className={classNames(
                  "d-flex align-items-center input-group-iconbtn p-1",
                  !show ? "show-password" : ""
                )}
              >
                <i
                  className="password-eye"
                  style={{
                    position: "absolute",
                    right: "7px",
                    top: "10px",
                  }}
                  onClick={handleEyeClick(0)}
                ></i>
              </div>
            </div>
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "密碼",
          hdStyle: { width: "20%" },
          child: (
            <div style={{ position: "relative" }}>
              <Input
                type={!show1 ? "password" : "text"}
                control={control}
                name={nameMaster(Emaster.newSecret)}
                error={errorsRoot?.newSecret}
                required
                onChange={(e) => {
                  if (e.target.value === "") {
                    const mapMaster = {
                      ...master,
                      [Emaster.confirmNewSecret]: "",
                    };
                    setValue("master", mapMaster);
                  }
                }}
              />
              <div
                className={classNames(
                  "d-flex align-items-center input-group-iconbtn p-1",
                  !show1 ? "show-password" : ""
                )}
              >
                <i
                  className="password-eye"
                  style={{
                    position: "absolute",
                    right: "7px",
                    top: "10px",
                  }}
                  onClick={handleEyeClick(1)}
                ></i>
              </div>
            </div>
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "再次輸入密碼",
          hdStyle: { width: "20%" },
          child: (
            <div style={{ position: "relative" }}>
              <Input
                className="flex-1"
                type={!show2 ? "password" : "text"}
                control={control}
                name={nameMaster(Emaster.confirmNewSecret)}
                error={errorsRoot?.confirmNewSecret}
                required
              />
              <div
                className={classNames(
                  "d-flex align-items-center input-group-iconbtn p-1",
                  !show2 ? "show-password" : ""
                )}
              >
                <i
                  className="password-eye"
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "10px",
                  }}
                  onClick={handleEyeClick(2)}
                ></i>
              </div>
            </div>
          ),
        },
      ],
    },
  ];

  return <GridForm rows={rows} />;
};

export default SelfChangeSecret;
