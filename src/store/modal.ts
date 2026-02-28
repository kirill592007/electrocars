import {create} from "zustand";

type Setter<T> = (fn: (prev: T) => T) => void;

type Store = {
    isTestDriveModalOpen: boolean;
    setIsTestDriveModalOpen: Setter<boolean>

    carName: string;
    setCarName: Setter<string>

    isRecallModalOpen: boolean;
    setIsRecallModalOpen: Setter<boolean>

    isQuestionModalOpen: boolean;
    setIsQuestionModalOpen: Setter<boolean>

    isRentModalOpen: boolean;
    setIsRentModalOpen: Setter<boolean>

    isUserAgreementModalOpen: boolean;
    setIsUserAgreementModalOpen: Setter<boolean>
}

export const ModalStore = create<Store>()((set) => ({
    isTestDriveModalOpen: false,
    setIsTestDriveModalOpen: (fn) => set((s) => ({ isTestDriveModalOpen: fn(s.isTestDriveModalOpen) })),

    carName: "",
    setCarName: (fn) => set((s) => ({ carName: fn(s.carName) })),

    isRecallModalOpen: false,
    setIsRecallModalOpen: (fn) => set((s) => ({ isRecallModalOpen: fn(s.isRecallModalOpen) })),

    isQuestionModalOpen: false,
    setIsQuestionModalOpen: (fn) => set((s) => ({ isQuestionModalOpen: fn(s.isQuestionModalOpen) })),

    isRentModalOpen: false,
    setIsRentModalOpen: (fn) => set((s) => ({ isRentModalOpen: fn(s.isRentModalOpen) })),

    isUserAgreementModalOpen: false,
    setIsUserAgreementModalOpen: (fn) => set((s) => ({ isUserAgreementModalOpen: fn(s.isUserAgreementModalOpen) })),
}))