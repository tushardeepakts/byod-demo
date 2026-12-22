/** Alert examples on their own (BannerAlert, ToastAlert, MutedAlert); mode from `byodsMode`. */
import { bannerAlert, mutedAlert, toastAlert } from '../../components/alert';
import { defineComponentBundle } from '../../components/shared/define-component-bundle';

export default defineComponentBundle([bannerAlert, toastAlert, mutedAlert]);
