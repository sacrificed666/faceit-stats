"use client";

import type { Player } from "@/features/squad/model/types";
import { useI18n } from "@/shared/i18n/useI18n";
import Avatar from "@/shared/ui/Avatar/Avatar";
import Picker from "@/shared/ui/Picker/Picker";

interface PlayerPickerProps {
  label: string;
  value: string;
  players: readonly Player[];
  onChange: (nickname: string) => void;
}

// The picker of one of the two players, each with their avatar and ELO
const PlayerPicker = ({ label, value, players, onChange }: PlayerPickerProps) => {
  const { format } = useI18n();
  return (
    <Picker
      label={label}
      showLabel
      value={value}
      onChange={onChange}
      options={players.map((player) => ({
        value: player.nickname,
        label: player.nickname,
        hint: format.integer(player.elo),
        leading: <Avatar src={player.avatar} name={player.nickname} size={24} />,
      }))}
    />
  );
};

export default PlayerPicker;
