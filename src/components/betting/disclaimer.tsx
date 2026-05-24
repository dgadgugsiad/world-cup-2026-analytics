import { AlertTriangle } from "lucide-react";

export function BettingDisclaimer() {
  return (
    <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20 text-xs text-muted-foreground">
      <AlertTriangle className="w-3.5 h-3.5 text-yellow-500 shrink-0 mt-0.5" />
      <div>
        <p className="font-medium text-yellow-400 mb-1">免责声明</p>
        <p>
          本网站仅提供数据分析与统计参考，所有赔率数据来源于公开市场，不构成任何形式的投注建议。
          博彩有风险，请理性对待。未成年人不得参与任何形式的博彩活动。
          模型预测基于历史数据与算法推算，不保证准确性与盈利性。
        </p>
        <p className="mt-1 text-muted-foreground/60">
          Disclaimer: This platform provides data analysis and statistical reference only. All odds data comes from public markets.
          This does not constitute betting advice. Gambling involves risk — please gamble responsibly.
          Model predictions are based on historical data and algorithms; accuracy and profitability are not guaranteed.
        </p>
      </div>
    </div>
  );
}
