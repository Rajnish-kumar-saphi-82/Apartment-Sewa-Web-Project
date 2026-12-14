import { DashboardService } from "../../../services/dashboard.service.js";
import { DashboardRepository } from "../../../repositories/dashboard.repository.js";

// Mock the repository
jest.mock("../../../repositories/dashboard.repository.js");

describe("Unit: DashboardService", () => {
  let dashboardService: DashboardService;
  let mockRepository: jest.Mocked<DashboardRepository>;

  beforeEach(() => {
    dashboardService = new DashboardService();
    mockRepository = DashboardRepository.prototype as jest.Mocked<DashboardRepository>;
    jest.clearAllMocks();
  });

  describe("Analytics", () => {
    test("should fetch analytics and calculate totals correctly", async () => {
      mockRepository.getUnits.mockResolvedValue([
        { status: "Occupied" },
        { status: "Vacant" }
      ] as any);
      mockRepository.getTenants.mockResolvedValue([{}, {}] as any);
      mockRepository.getBills.mockResolvedValue([
        { status: "Paid", totalCost: 5000 },
        { status: "Pending", totalCost: 2000 }
      ] as any);
      mockRepository.getTickets.mockResolvedValue([{}, {}, {}] as any);
      mockRepository.getNotices.mockResolvedValue([{}] as any);

      const analytics = await dashboardService.getAnalytics();

      expect(analytics.counts.units).toBe(2);
      expect(analytics.counts.occupiedUnits).toBe(1);
      expect(analytics.counts.vacantUnits).toBe(1);
      expect(analytics.counts.tenants).toBe(2);
      expect(analytics.counts.bills).toBe(2);
      expect(analytics.counts.paidBills).toBe(1);
      expect(analytics.counts.pendingBills).toBe(1);
      expect(analytics.money.totalRevenue).toBe(5000);
      expect(analytics.money.pendingAmount).toBe(2000);
    });
  });

  describe("Notices", () => {
    test("should create a notice", async () => {
      mockRepository.createNotice.mockResolvedValue({ id: "notice1", title: "Test Notice" } as any);
      const notice = await dashboardService.createNotice({ title: "Test Notice" } as any);
      expect(notice.title).toBe("Test Notice");
      expect(mockRepository.createNotice).toHaveBeenCalledWith(expect.objectContaining({
        title: "Test Notice",
        date: expect.any(String)
      }));
    });

    test("should get notices", async () => {
      mockRepository.getNotices.mockResolvedValue([{ title: "Notice 1" }] as any);
      const notices = await dashboardService.getNotices();
      expect(notices.length).toBe(1);
    });

    test("should throw 404 when getting non-existent notice", async () => {
      mockRepository.getNoticeById.mockResolvedValue(null);
      await expect(dashboardService.getNoticeById("bad-id")).rejects.toEqual({ status: 404, message: "Notice not found" });
    });
  });

  describe("Units", () => {
    test("should throw 400 when creating existing unit", async () => {
      mockRepository.findUnitByFlatNo.mockResolvedValue({ flatNo: "101" } as any);
      await expect(dashboardService.createUnit({ flatNo: "101" } as any)).rejects.toEqual({ status: 400, message: "Unit 101 already exists" });
    });

    test("should throw 404 when updating non-existent unit", async () => {
      mockRepository.updateUnit.mockResolvedValue(null);
      await expect(dashboardService.updateUnitStatus("bad-id", { status: "Occupied" } as any)).rejects.toEqual({ status: 404, message: "Unit not found" });
    });
  });

  describe("Bills", () => {
    test("should calculate totalCost when creating a bill", async () => {
      mockRepository.findTenantByFlatNo.mockResolvedValue(null);
      mockRepository.getUnits.mockResolvedValue([]);
      mockRepository.createBill.mockImplementation((data) => Promise.resolve(data as any));
      
      const bill = await dashboardService.createBill({
        flatNo: "101",
        rentCost: 10000,
        electricityCost: 1500,
        waterCost: 500,
        serviceCost: 2000
      } as any);

      expect(bill.totalCost).toBe(14000);
      expect(bill.status).toBe("Pending");
    });
  });

  describe("Tickets", () => {
    test("should resolve ticket urgency when status is Fixed", async () => {
      mockRepository.updateTicket.mockResolvedValue({ status: "Fixed", urgency: "resolved" } as any);
      
      const ticket = await dashboardService.updateTicketStatus("t1", { status: "Fixed" });
      
      expect(mockRepository.updateTicket).toHaveBeenCalledWith("t1", {
        status: "Fixed",
        urgency: "resolved"
      });
      expect(ticket.status).toBe("Fixed");
    });
  });
});
