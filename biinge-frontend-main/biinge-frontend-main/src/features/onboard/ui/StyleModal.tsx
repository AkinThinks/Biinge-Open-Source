"use client";
import StyleableButton from "@/components/ui/StyleableButton";
import { useGetStyleGuide, useUpdateStyleGuide } from "@/services/profile";
import {
  Box,
  Flex,
  HStack,
  Modal,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  Textarea,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useOnboardContext } from "../partials/OnboardContext";
import { sanitizeString } from "@/utils/function/helper";

interface Props {
  open: boolean;
  handleClose: () => void;
}

const StyleModal = ({ open, handleClose }: Props) => {
  const { onClose } = useDisclosure();
  const [editable, setEditable] = useState(false);
  const [styleGuideText, setStyleGuideText] = useState("");
  const [initialStyleGuideText, setInitialStyleGuideText] = useState("");
  const { data, updateData } = useOnboardContext();
  const toast = useToast();

  const { mutateAsync } = useUpdateStyleGuide();

  useEffect(() => {
    const sanitizedStyle = sanitizeString(data.styleGuide);
    setStyleGuideText(sanitizedStyle);
    setInitialStyleGuideText(sanitizedStyle);
  }, [data.styleGuide]);

  const handleSave = async () => {
    if (styleGuideText !== initialStyleGuideText) {
      try {
        await mutateAsync({ style: styleGuideText });
        updateData({ ...data, styleGuide: styleGuideText });
        setInitialStyleGuideText(styleGuideText);
        toast({
          title: "Style guide updated",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } catch (error) {
        toast({
          title: "Failed to update style guide",
          description: `${error}`,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    }
    setEditable(false);
  };

  return (
    <Modal isOpen={open} onClose={onClose} size={["sm", "2xl"]}>
      <ModalOverlay />
      <ModalContent p={5} w={["350px", "1000px"]}>
        <Flex justifyContent={"space-between"}>
          <Box>
            <Text fontWeight={"bold"} color={"brand.primary"}>
              Writing Style Guide
            </Text>
            <Text color={"brand.primary"} fontSize={"small"}>
              Review and edit the writing style guide.
            </Text>
          </Box>
          <HStack>
            <StyleableButton
              bg={"#F5F5F5"}
              color={"brand.primary"}
              onClick={handleClose}
            >
              Cancel
            </StyleableButton>
            <StyleableButton
              onClick={editable ? handleSave : () => setEditable(true)}
            >
              {editable ? "Save Changes" : "Edit"}
            </StyleableButton>
          </HStack>
        </Flex>
        <Box h={"100%"} mt={5}>
          <Textarea
            readOnly={!editable}
            h={"60vh"}
            value={styleGuideText}
            onChange={(e) => setStyleGuideText(e.target.value)}
          />
        </Box>
      </ModalContent>
    </Modal>
  );
};

export default StyleModal;
