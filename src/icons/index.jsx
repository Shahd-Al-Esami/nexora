/**
 * Icons from lucide-react (npm install lucide-react).
 * Re-exported under the same names used throughout the project:
 *   import { SearchIcon, StarIcon } from "../icons";
 *   <SearchIcon size={20} className="text-primary" />
 *   <StarIcon filled className="text-star" />
 */
import {
  Search,
  Menu,
  X,
  Filter,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Star,
  Clock,
  User,
  Users,
  ChartColumn,
  Briefcase,
  BookOpen,
  CirclePlay,
  Check,
  CircleCheck,
  Code,
  Palette,
  Megaphone,
  GraduationCap,
  Award,
  Layers,
  Mail,
  Target,Eye
} from "lucide-react";

/* ---------- Interface & navigation ---------- */
export const SearchIcon = Search;
export const MenuIcon = Menu;
export const CloseIcon = X;
export const FilterIcon = Filter;
export const ChevronDownIcon = ChevronDown;
/* in RTL pages: ArrowRight = "back", ArrowLeft = "forward" */
export const ArrowRightIcon = ArrowRight;
export const ArrowLeftIcon = ArrowLeft;

/* ---------- Courses & ratings ---------- */
export const StarIcon = ({ filled = false, ...props }) => (
  <Star {...props} fill={filled ? "currentColor" : "none"} />
);
export const ClockIcon = Clock;
export const UserIcon = User;
export const UsersIcon = Users;
export const BarChartIcon = ChartColumn;
export const BriefcaseIcon = Briefcase;
export const BookOpenIcon = BookOpen;
export const PlayCircleIcon = CirclePlay;
export const CheckIcon = Check;
export const CheckCircleIcon = CircleCheck;

/* ---------- Categories ---------- */
export const CodeIcon = Code;
export const PaletteIcon = Palette;
export const MegaphoneIcon = Megaphone;

/* ---------- Platform features ---------- */
export const GraduationCapIcon = GraduationCap;
export const AwardIcon = Award;
export const LayersIcon = Layers;

/* ---------- Contact (Footer) ---------- */
export const MailIcon = Mail;




/* ---------- Vision & Mission ---------- */

export const TargetIcon = Target;

export const EyeIcon = Eye;