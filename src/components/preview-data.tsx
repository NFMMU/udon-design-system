// コンポーネントのプレビューで使うデータ。
// MDX は本文中にオブジェクトリテラルを書けないため、ここに置く。

import { Button, Modal, Snackbar } from "@nfmmu/udon-react";
import * as React from "react";

export const breadcrumbItems = [
	{ label: "ホーム", href: "/" },
	{ label: "プロダクト" },
];

export const dropdownOptions = [
	{ value: "a", label: "A" },
	{ value: "b", label: "B" },
];

export const carouselItems = [
	<div key="1">1</div>,
	<div key="2">2</div>,
	<div key="3">3</div>,
];

/** モーダルは開いたままにせず、ボタンで開くようにする。 */
export function ModalDemo() {
	const [open, setOpen] = React.useState(false);
	const close = () => setOpen(false);
	return (
		<>
			<Button onClick={() => setOpen(true)}>モーダルを開く</Button>
			<Modal open={open} title="確認" onConfirm={close} onCancel={close}>
				この操作を続けますか？
			</Modal>
		</>
	);
}

/** 取り返しのつかない操作の確認と、実行後の取り消し。 */
export function DestructiveDemo() {
	const [open, setOpen] = React.useState(false);
	const [deleted, setDeleted] = React.useState(false);
	const close = () => setOpen(false);
	return (
		<>
			<Button variant="danger" onClick={() => setOpen(true)}>
				削除する
			</Button>
			<Modal
				open={open}
				title="削除の確認"
				destructive
				confirmLabel="削除する"
				cancelLabel="キャンセル"
				onConfirm={() => {
					setOpen(false);
					setDeleted(true);
				}}
				onCancel={close}
			>
				この作品を削除します。この操作は取り消せません。
			</Modal>
			{deleted ? (
				<Snackbar
					action={
						<button type="button" onClick={() => setDeleted(false)}>
							元に戻す
						</button>
					}
				>
					削除しました
				</Snackbar>
			) : null}
		</>
	);
}
