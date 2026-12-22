<script lang="ts">
    // What is known about the keyboard plugged in. Nothing is guessed: what the keyboard or the browser doesn't say
    // shows as not provided. How the app talks to a keyboard that answers can be changed here, which reads it again.
    import { CommunicationChoice, type KeyboardInfo } from "$presentation";
    import { direction, language, t } from "./l10n.svelte";
    import { channelText, commandsText, communicationStatus, communicationTitle, interfaceRoleTitle } from "./names";

    let {
        info,
        canChangeCommunication = false,
        onchoosecommunication = () => {},
    }: {
        info: KeyboardInfo;
        /** Whether the communication can be changed now — not while the keyboard is busy. */
        canChangeCommunication?: boolean;
        onchoosecommunication?: (choice: CommunicationChoice) => void;
    } = $props();
</script>

{#snippet provided(value: string | null)}
    {#if value === null}
        <dd class="dim">{t("Not provided by the keyboard")}</dd>
    {:else}
        <dd class="selectable"><bdi>{value}</bdi></dd>
    {/if}
{/snippet}

<div class="info">
    <h3>{t("Keyboard Information")}</h3>
    <dl>
        <dt>USB ID</dt>
        <dd class="selectable mono"><bdi dir="ltr">{info.usbId}</bdi></dd>
        <dt>{t("Name")}</dt>
        {@render provided(info.name)}
        <dt>{t("Manufacturer")}</dt>
        {@render provided(info.manufacturer)}
        <dt>{t("Serial Number")}</dt>
        {@render provided(info.serialNumber)}
        <!-- No USB descriptor names the chip. -->
        <dt>{t("Chip")}</dt>
        {@render provided(null)}
        <dt>{t("Firmware")}</dt>
        {#if info.firmware.kind === "reported"}
            <dd>
                <bdi class="selectable">{info.firmware.type}</bdi>
                <span class="caption dim">{t("Keys: %lld · Knobs: %lld", info.firmware.keys, info.firmware.knobs)}</span
                >
                {#if !info.firmware.isTested}
                    <span class="caption warning">{t("Not tested yet")}</span>
                {/if}
            </dd>
        {:else if info.firmware.kind === "release"}
            <dd class="selectable"><bdi>{info.firmware.version}</bdi></dd>
        {:else}
            {@render provided(null)}
        {/if}
        {#if info.usb !== null}
            <dt>USB</dt>
            <dd class="selectable"><bdi>{info.usb}</bdi></dd>
        {/if}
        {#if info.power !== null}
            <dt>{t("Power")}</dt>
            <dd class="selectable"><bdi>{info.power}&nbsp;mA</bdi></dd>
        {/if}
        {#if info.interfaces.length > 0}
            <dt>{t("Interfaces")}</dt>
            <dd>
                {#each info.interfaces as item (item.number)}
                    <span class="selectable"
                        >{item.number}&nbsp;&nbsp;{item.roles.map(interfaceRoleTitle).join(", ")}{item.isConfiguration
                            ? direction(language()) === "rtl"
                                ? "  →"
                                : "  ←"
                            : ""}</span
                    >
                {/each}
            </dd>
        {/if}
        <dt>{t("Configuration Channel")}</dt>
        <!-- Sentences in the interface's language, so its direction too; their values are isolated by t(). -->
        <dd class="selectable">{channelText(info.channel)}</dd>
        <dt>{t("Commands")}</dt>
        <dd class="selectable">{commandsText(info.commands)}</dd>
        {#if info.communication !== null}
            {@const communication = info.communication}
            <dt>{t("Communication")}</dt>
            <dd>
                <!-- A list, not three buttons side by side: the titles don't fit the popover's width in every language. -->
                <select
                    aria-label={t("Communication")}
                    value={communication.choice}
                    disabled={!canChangeCommunication}
                    onchange={(event) => {
                        const target = CommunicationChoice.ALL.find((choice) => choice === event.currentTarget.value);
                        // The list shows what is in use: a change waits for the keyboard to be read again, and may be
                        // given up when the changes not saved are kept.
                        event.currentTarget.value = communication.choice;
                        if (target) onchoosecommunication(target);
                    }}
                >
                    {#each CommunicationChoice.ALL as choice (choice)}
                        <option value={choice}>{communicationTitle(choice)}</option>
                    {/each}
                </select>
                <span
                    class="caption"
                    class:dim={communication.settlement !== "unanswered"}
                    class:warning={communication.settlement === "unanswered"}>{communicationStatus(communication)}</span
                >
            </dd>
        {/if}
    </dl>
</div>

<style>
    .info {
        width: min(440px, calc(100vw - 40px));
        padding: 8px 8px 6px;
    }

    h3 {
        margin: 0 0 12px;
        font-size: 1em;
        font-weight: 700;
    }

    dl {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr);
        gap: 8px 14px;
        margin: 0;
    }

    dt {
        color: var(--mk-dim);
        text-align: end;
    }

    dd {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin: 0;
        overflow-wrap: anywhere;
        white-space: pre-wrap;
    }

    .dim {
        color: var(--mk-dim);
    }

    .caption {
        font-size: 0.85em;
    }

    .warning {
        color: var(--mk-warning-text);
    }

    select {
        align-self: flex-start;
        max-width: 100%;
        padding: 4px 8px;
        border: 1px solid var(--mk-line-strong);
        border-radius: 8px;
        background: var(--mk-field);
        color: inherit;
        font: inherit;
        cursor: pointer;
    }

    select:focus-visible {
        outline: 2px solid var(--mk-accent);
        outline-offset: 1px;
    }

    select:disabled {
        opacity: 0.5;
        cursor: default;
    }

    .mono {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }

    .selectable {
        user-select: text;
    }
</style>
