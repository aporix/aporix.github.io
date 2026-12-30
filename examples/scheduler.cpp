#include <iostream>
#include <utility>
#include <coroutine>
#include <functional>
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>

class CoroutineContext {
public:
    struct Awaiter {
        CoroutineContext& ctx_;
        std::string msg_key_;

        Awaiter(CoroutineContext& ctx, std::string key)
            : ctx_(ctx), msg_key_(std::move(key)) {}

        bool await_ready() noexcept {
            return ctx_.messages_.find(msg_key_) != ctx_.messages_.end();
        }

        void await_suspend(std::coroutine_handle<> h) {
            ctx_.waiters_[msg_key_].push_back(h);
        }

        std::string await_resume() {
            return ctx_.messages_.at(msg_key_);
        }
    };

    Awaiter wait_for(const std::string& key) {
        return Awaiter(*this, key);
    }

    void message_arrive(const std::string& key, const std::string& value) {
        messages_[key] = value;
        if (waiters_.find(key) != waiters_.end()) {
            for (auto h : waiters_[key]) {
                tasks_.push([h]() { h.resume(); });
            }
            waiters_[key].clear();
        }
        // The owner drains the queue after dispatch.
    }

    void run_tasks() {
        while (!tasks_.empty()) {
            auto task = tasks_.front();
            tasks_.pop();
            task();
        }
    }

    void purge_message(const std::string& key) {
        messages_.erase(key);
    }

private:
    std::unordered_map<std::string, std::string> messages_;
    std::unordered_map<std::string, std::vector<std::coroutine_handle<>>> waiters_;
    std::queue<std::function<void()>> tasks_;
};

#include <coroutine>
#include <exception>

struct Task {
    struct promise_type {
        std::exception_ptr exception_;

        Task get_return_object() noexcept {
            return Task{std::coroutine_handle<promise_type>::from_promise(*this)};
        }

        std::suspend_always initial_suspend() noexcept { return {}; }
        std::suspend_always final_suspend() noexcept { return {}; }
        void unhandled_exception() noexcept { exception_ = std::current_exception(); }
        void return_void() noexcept {}
    };

    explicit Task(std::coroutine_handle<promise_type> h) : coro_(h) {}

    Task(const Task&) = delete;
    Task& operator=(const Task&) = delete;

    void start() {
        if (std::exchange(started_, true)) return;
        if (coro_ && !coro_.done()) {
            coro_.resume();
        }
    }

    void rethrow_exception_if_any() {
        if (coro_.done() && coro_.promise().exception_) {
            std::rethrow_exception(coro_.promise().exception_);
        }
    }

    ~Task() {
        if (coro_) {
            coro_.destroy();
        }
    }

private:
    bool started_ = false;
    std::coroutine_handle<promise_type> coro_;
};

Task process_A(CoroutineContext& ctx) {
    auto msgA = co_await ctx.wait_for("A");
    std::cout << "[A] Received: " << msgA << "\n";
}

Task process_B(CoroutineContext& ctx) {
    co_await ctx.wait_for("A");
    auto msgB = co_await ctx.wait_for("B");
    std::cout << "[B] Received: " << msgB << "\n";
}

Task process_C(CoroutineContext& ctx) {
    co_await ctx.wait_for("B");
    auto msgC = co_await ctx.wait_for("C");
    std::cout << "[C] Received: " << msgC << "\n";
}

int main() {
    CoroutineContext ctx;
    auto a = process_A(ctx);
    auto b = process_B(ctx);
    auto c = process_C(ctx);
    a.start();
    b.start();
    c.start();
    for (auto key : {"B", "A", "C"}) {
        std::cout << "Deliver " << key << '\n';
        ctx.message_arrive(key, key);
        ctx.run_tasks();
    }
    a.rethrow_exception_if_any();
    b.rethrow_exception_if_any();
    c.rethrow_exception_if_any();
}
