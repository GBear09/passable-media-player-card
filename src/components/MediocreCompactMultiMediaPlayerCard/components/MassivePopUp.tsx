import { useContext, useMemo } from "preact/hooks";
import {
  CardContext,
  CardContextType,
  CardContextProvider,
} from "@components/CardContext";
import {
  IconButton,
  Icon,
  useHass,
  usePlayer,
  MediocreLargeMultiMediaPlayerCard,
} from "@components";
import { css } from "@emotion/react";
import { useActionProps } from "@hooks";
import { MediocreMultiMediaPlayerCardConfig } from "@types";
import { getDeviceIcon } from "@utils";
import { dialogSlideUp, fadeIn, theme } from "@constants";
import { useSelectedPlayer } from "@components/SelectedPlayerContext";

const headerHeight = 58;

const styles = {
  overlay: css({
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 8, // Above header and below dialogs
    backgroundColor: "var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32))",
    backdropFilter: "var(--ha-dialog-scrim-backdrop-filter, none)",
    WebkitBackdropFilter: "var(--ha-dialog-scrim-backdrop-filter, none)",
    animation: `${fadeIn} ${theme.motion.effectsDefault}`,
    transition: `opacity ${theme.motion.effectsDefault}`,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
    "@media screen and (min-height: 832px)": {
      alignItems: "center",
    },
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
      transition: "none",
    },
  }),
  clickableBackground: css({
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
  }),
  popUpContainer: css({
    position: "relative",
    animation: `${dialogSlideUp} ${theme.motion.spatialDefault} forwards`,
    maxHeight: "98vh",
    height: "fit-content",
    width: "424px",
    maxWidth: "98vw",
    backgroundColor: theme.colors.dialog,
    color: theme.colors.onDialog,
    overflow: "hidden",
    boxShadow:
      "var(--ha-dialog-box-shadow, var(--ha-box-shadow-l, 0 8px 32px rgba(0, 0, 0, 0.28)))",
    borderTopLeftRadius:
      "var(--ha-dialog-border-radius, var(--md-sys-shape-corner-extra-large, 28px))",
    borderTopRightRadius:
      "var(--ha-dialog-border-radius, var(--md-sys-shape-corner-extra-large, 28px))",
    "@media screen and (min-height: 832px)": {
      borderRadius:
        "var(--ha-dialog-border-radius, var(--md-sys-shape-corner-extra-large, 28px))",
    },
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
    },
  }),
  popUpContent: css({
    display: "grid",
    height: "100%",
  }),
  popUpHeader: css({
    display: "flex",
    height: headerHeight,
    justifyContent: "flex-start",
    alignItems: "center",
    padding: "0px 16px",
    borderBottom: `1px solid ${theme.colors.onDialogDivider}`,
    gap: "8px",
  }),
  title: css({
    margin: 0,
    fontSize: "18px",
    fontWeight: 500,
    color: theme.colors.onDialog,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    marginRight: "auto",
  }),
  massiveCard: css({
    maxHeight: `calc(98vh - ${headerHeight}px)`,
    maxWidth: "98vw",
    width: "100%",
    height: 754,
    overflow: "hidden",
  }),
};

export const MassivePopUp = ({
  visible,
  setVisible,
}: {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}) => {
  const hass = useHass();
  const { config, rootElement } =
    useContext<CardContextType<MediocreMultiMediaPlayerCardConfig>>(
      CardContext
    );

  const { selectedPlayer } = useSelectedPlayer();
  const { entity_id, speaker_group_entity_id } = selectedPlayer || {};
  const {
    attributes: {
      friendly_name: friendlyName,
      icon,
      device_class: deviceClass,
    },
  } = usePlayer();

  const groupMembers =
    hass.states[speaker_group_entity_id ?? entity_id!]?.attributes
      ?.group_members;
  const mdiIcon = getDeviceIcon({ icon, deviceClass });

  const cardConfig = useMemo(() => {
    if (config.size === "large") return config;
    const {
      size: _size,
      tap_opens_popup: _tap_opens_popup,
      options,
      ...commonConfig
    } = config;
    return {
      ...commonConfig,
      entity_id,
      size: "large",
      mode: "in-card",
      disable_player_focus_switching: true,
      options: {
        hide_selected_player_header: true,
        transparent_background_on_home: true,
        player_is_active_when: options?.player_is_active_when,
        show_volume_step_buttons: options?.show_volume_step_buttons,
        use_volume_up_down_for_step_buttons:
          options?.use_volume_up_down_for_step_buttons,
        ...(options?.skip_controls
          ? { skip_controls: options.skip_controls }
          : {}),
        ...(options?.skip_backward_seconds !== undefined
          ? { skip_backward_seconds: options.skip_backward_seconds }
          : {}),
        ...(options?.skip_forward_seconds !== undefined
          ? { skip_forward_seconds: options.skip_forward_seconds }
          : {}),
      },
    };
  }, [config, entity_id]);

  const moreInfoButtonProps = useActionProps({
    rootElement,
    actionConfig: {
      tap_action: {
        action: "more-info",
      },
      entity: entity_id,
    },
  });

  if (!visible) {
    return null;
  }

  return (
    <div css={styles.overlay}>
      <div css={styles.clickableBackground} onClick={() => setVisible(false)} />
      <div css={styles.popUpContainer}>
        <div css={styles.popUpHeader}>
          <IconButton
            icon="mdi:close"
            size="small"
            onClick={() => setVisible(false)}
          />
          <Icon size={"small"} icon={mdiIcon} />
          <h2 css={styles.title}>
            {friendlyName}
            {groupMembers?.length > 1 && (
              <span> +{groupMembers.length - 1}</span>
            )}
          </h2>
          <IconButton
            size="small"
            {...moreInfoButtonProps}
            icon="mdi:dots-vertical"
          />
        </div>
        <div css={styles.popUpContent}>
          <CardContextProvider rootElement={rootElement} config={cardConfig}>
            <MediocreLargeMultiMediaPlayerCard css={styles.massiveCard} />
          </CardContextProvider>
        </div>
      </div>
    </div>
  );
};
