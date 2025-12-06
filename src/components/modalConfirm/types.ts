import { ModalProps } from "react-native";

export interface IModalConfimProps extends ModalProps {
  title: string;
  onConfirm: () => Promise<void>;
}
