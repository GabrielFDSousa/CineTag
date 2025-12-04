import { ModalProps } from "react-native";

export interface IModalListsProps extends ModalProps {
  cdListSelected: number;
  setCdList: (cdList: number) => void;
  handleSaveTitle: () => Promise<void>;
}
